import { eq, desc, and, or } from "drizzle-orm";
import { drizzle } from "drizzle-orm/neon-serverless";
import { Pool, neonConfig } from "@neondatabase/serverless";
import ws from "ws";
import { 
  users, 
  smsLogs, 
  blacklist, 
  settings,
  type User, 
  type InsertUser,
  type SmsLog,
  type InsertSmsLog,
  type Blacklist,
  type InsertBlacklist,
  type Settings,
  type InsertSettings
} from "@shared/schema";

// Configure WebSocket for Neon serverless
neonConfig.webSocketConstructor = ws;

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const db = drizzle(pool);

export interface IStorage {
  // User operations
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  getAllUsers(): Promise<User[]>;
  deleteUser(id: string): Promise<void>;
  updateUserBalance(id: string, balance: number): Promise<void>;

  // SMS Log operations
  getSmsLogs(senderId: string, limit?: number): Promise<SmsLog[]>;
  getSmsLogsByStatus(senderId: string, isReply: boolean, limit?: number): Promise<SmsLog[]>;
  getSmsLogsByPhone(senderId: string, phone: string): Promise<SmsLog[]>;
  createSmsLog(log: InsertSmsLog): Promise<SmsLog>;
  getSmsStats(senderId: string): Promise<{ sent: number; delivered: number; failed: number }>;
  deleteAllSmsLogs(senderId: string): Promise<void>;

  // Blacklist operations
  getAllBlacklist(): Promise<Blacklist[]>;
  getBlacklistByPhone(phone: string): Promise<Blacklist | undefined>;
  createBlacklist(entry: InsertBlacklist): Promise<Blacklist>;
  deleteBlacklist(phone: string): Promise<void>;
  deleteBlacklistById(id: string): Promise<void>;

  // Settings operations
  getSetting(key: string): Promise<Settings | undefined>;
  setSetting(key: string, value: string): Promise<Settings>;
}

export class DbStorage implements IStorage {
  // User operations
  async getUser(id: string): Promise<User | undefined> {
    const result = await db.select().from(users).where(eq(users.id, id)).limit(1);
    return result[0];
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const result = await db.select().from(users).where(eq(users.username, username)).limit(1);
    return result[0];
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const result = await db.insert(users).values(insertUser).returning();
    return result[0];
  }

  async getAllUsers(): Promise<User[]> {
    return await db.select().from(users).orderBy(desc(users.createdAt));
  }

  async deleteUser(id: string): Promise<void> {
    await db.delete(users).where(eq(users.id, id));
  }

  async updateUserBalance(id: string, balance: number): Promise<void> {
    await db.update(users).set({ balance: balance.toString() }).where(eq(users.id, id));
  }

  // SMS Log operations
  async getSmsLogs(senderId: string, limit: number = 100): Promise<SmsLog[]> {
    return await db
      .select()
      .from(smsLogs)
      .where(eq(smsLogs.senderId, senderId))
      .orderBy(desc(smsLogs.createdAt))
      .limit(limit);
  }

  async getSmsLogsByStatus(senderId: string, isReply: boolean, limit: number = 50): Promise<SmsLog[]> {
    return await db
      .select()
      .from(smsLogs)
      .where(and(eq(smsLogs.senderId, senderId), eq(smsLogs.isReply, isReply)))
      .orderBy(desc(smsLogs.createdAt))
      .limit(limit);
  }

  async getSmsLogsByPhone(senderId: string, phone: string): Promise<SmsLog[]> {
    return await db
      .select()
      .from(smsLogs)
      .where(and(eq(smsLogs.senderId, senderId), eq(smsLogs.recipientNumber, phone)))
      .orderBy(desc(smsLogs.createdAt));
  }

  async createSmsLog(log: InsertSmsLog): Promise<SmsLog> {
    const result = await db.insert(smsLogs).values(log).returning();
    return result[0];
  }

  async getSmsStats(senderId: string): Promise<{ sent: number; delivered: number; failed: number }> {
    const allLogs = await db
      .select()
      .from(smsLogs)
      .where(eq(smsLogs.senderId, senderId));

    return {
      sent: allLogs.filter(log => !log.isReply).length,
      delivered: allLogs.filter(log => log.status === "delivered").length,
      failed: allLogs.filter(log => log.status === "failed").length,
    };
  }

  async deleteAllSmsLogs(senderId: string): Promise<void> {
    await db.delete(smsLogs).where(eq(smsLogs.senderId, senderId));
  }

  // Blacklist operations
  async getAllBlacklist(): Promise<Blacklist[]> {
    return await db.select().from(blacklist).orderBy(desc(blacklist.createdAt));
  }

  async getBlacklistByPhone(phone: string): Promise<Blacklist | undefined> {
    const result = await db.select().from(blacklist).where(eq(blacklist.phoneNumber, phone)).limit(1);
    return result[0];
  }

  async createBlacklist(entry: InsertBlacklist): Promise<Blacklist> {
    const result = await db.insert(blacklist).values(entry).returning();
    return result[0];
  }

  async deleteBlacklist(phone: string): Promise<void> {
    await db.delete(blacklist).where(eq(blacklist.phoneNumber, phone));
  }

  async deleteBlacklistById(id: string): Promise<void> {
    await db.delete(blacklist).where(eq(blacklist.id, id));
  }

  // Settings operations
  async getSetting(key: string): Promise<Settings | undefined> {
    const result = await db.select().from(settings).where(eq(settings.key, key)).limit(1);
    return result[0];
  }

  async setSetting(key: string, value: string): Promise<Settings> {
    const existing = await this.getSetting(key);
    
    if (existing) {
      const result = await db
        .update(settings)
        .set({ value, updatedAt: new Date() })
        .where(eq(settings.key, key))
        .returning();
      return result[0];
    } else {
      const result = await db.insert(settings).values({ key, value }).returning();
      return result[0];
    }
  }
}

export const storage = new DbStorage();
