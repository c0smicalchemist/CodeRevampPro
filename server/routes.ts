import type { Express } from "express";
import { createServer, type Server } from "http";
import express from "express";
import multer from "multer";
import csv from "csv-parser";
import { Readable } from "stream";
import { storage } from "./storage";
import { hashPassword, comparePassword, generateToken, requireAuth, requireRole, type AuthRequest } from "./auth";

const upload = multer({ storage: multer.memoryStorage() });

export async function registerRoutes(app: Express): Promise<Server> {
  app.use(express.json());

  // ============================================
  // Authentication Routes
  // ============================================

  app.post("/api/auth/login", async (req, res) => {
    try {
      const { username, password } = req.body;

      if (!username || !password) {
        return res.status(400).json({ error: "Username and password are required" });
      }

      const user = await storage.getUserByUsername(username);
      if (!user) {
        return res.status(401).json({ error: "Invalid credentials" });
      }

      const isValid = await comparePassword(password, user.password);
      if (!isValid) {
        return res.status(401).json({ error: "Invalid credentials" });
      }

      const token = generateToken(user.id);

      res.json({ 
        token,
        user: {
          id: user.id,
          username: user.username,
          role: user.role,
          balance: parseFloat(user.balance),
        }
      });
    } catch (error) {
      console.error("Login error:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  app.get("/api/auth/me", requireAuth, async (req: AuthRequest, res) => {
    try {
      const user = req.user!;
      res.json({
        id: user.id,
        username: user.username,
        role: user.role,
        balance: parseFloat(user.balance),
      });
    } catch (error) {
      console.error("Get user error:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  // ============================================
  // SMS Management Routes
  // ============================================

  app.get("/api/sms/inbox/:type", requireAuth, async (req: AuthRequest, res) => {
    try {
      const { type } = req.params;
      const userId = req.userId!;

      let logs;
      if (type === "all") {
        logs = await storage.getSmsLogs(userId, 100);
      } else if (type === "sent") {
        logs = await storage.getSmsLogsByStatus(userId, false, 50);
      } else if (type === "replied") {
        logs = await storage.getSmsLogsByStatus(userId, true, 50);
      } else {
        return res.status(400).json({ error: "Invalid inbox type" });
      }

      const messages = logs.map(log => ({
        id: log.id,
        phone: log.recipientNumber,
        content: log.content,
        status: log.status,
        time: log.createdAt.toISOString(),
      }));

      res.json(messages);
    } catch (error) {
      console.error("Get inbox error:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  app.get("/api/sms/conversation/:phone", requireAuth, async (req: AuthRequest, res) => {
    try {
      const { phone } = req.params;
      const userId = req.userId!;

      const logs = await storage.getSmsLogsByPhone(userId, phone);

      const messages = logs.map(log => ({
        id: log.id,
        content: log.content,
        status: log.status,
        time: log.createdAt.toISOString(),
        isSent: !log.isReply,
      }));

      res.json(messages);
    } catch (error) {
      console.error("Get conversation error:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  app.post("/api/sms/reply", requireAuth, async (req: AuthRequest, res) => {
    try {
      const { phone, content } = req.body;
      const user = req.user!;

      if (!phone || !content) {
        return res.status(400).json({ error: "Phone and content are required" });
      }

      // Check if number is blocked
      const blocked = await storage.getBlacklistByPhone(phone);
      if (blocked) {
        return res.status(400).json({ error: "Cannot send to blocked number" });
      }

      // Get SMS rate
      const rateSetting = await storage.getSetting("sms_rate");
      const rate = rateSetting ? parseFloat(rateSetting.value) : 0.02;

      const balance = parseFloat(user.balance);
      if (balance < rate) {
        return res.status(400).json({ error: "Insufficient balance" });
      }

      // Deduct balance
      await storage.updateUserBalance(user.id, balance - rate);

      // Create SMS log
      const log = await storage.createSmsLog({
        senderId: user.id,
        recipientNumber: phone,
        content,
        charCount: content.length,
        segmentCount: Math.ceil(content.length / 160),
        cost: rate.toString(),
        status: "sent",
        isReply: false,
      });

      res.json({ 
        success: true,
        message: "Reply sent",
        log: {
          id: log.id,
          phone: log.recipientNumber,
          content: log.content,
          status: log.status,
          time: log.createdAt.toISOString(),
        }
      });
    } catch (error) {
      console.error("Send reply error:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  app.get("/api/sms/stats", requireAuth, async (req: AuthRequest, res) => {
    try {
      const userId = req.userId!;
      const stats = await storage.getSmsStats(userId);
      res.json(stats);
    } catch (error) {
      console.error("Get stats error:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  app.delete("/api/sms/purge", requireAuth, async (req: AuthRequest, res) => {
    try {
      const userId = req.userId!;
      await storage.deleteAllSmsLogs(userId);
      res.json({ success: true, message: "Inbox purged" });
    } catch (error) {
      console.error("Purge error:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  app.get("/api/sms/export", requireAuth, async (req: AuthRequest, res) => {
    try {
      const userId = req.userId!;
      const logs = await storage.getSmsLogs(userId, 1000);

      const csvData = [
        ["Phone", "Content", "Status", "Time"],
        ...logs.map(log => [
          log.recipientNumber,
          log.content,
          log.status,
          log.createdAt.toISOString(),
        ])
      ];

      const csvContent = csvData.map(row => row.map(cell => `"${cell}"`).join(",")).join("\n");

      res.setHeader("Content-Type", "text/csv");
      res.setHeader("Content-Disposition", `attachment; filename="messages_${new Date().toISOString().split('T')[0]}.csv"`);
      res.send(csvContent);
    } catch (error) {
      console.error("Export error:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  // ============================================
  // Blacklist Routes
  // ============================================

  app.get("/api/blacklist", requireAuth, async (req: AuthRequest, res) => {
    try {
      const blocked = await storage.getAllBlacklist();

      const blockedNumbers = blocked.map(b => ({
        id: b.id,
        phone: b.phoneNumber,
        reason: b.reason || "",
        time: b.createdAt.toISOString(),
      }));

      res.json(blockedNumbers);
    } catch (error) {
      console.error("Get blacklist error:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  app.post("/api/blacklist/block", requireAuth, async (req: AuthRequest, res) => {
    try {
      const { phone, reason } = req.body;

      if (!phone) {
        return res.status(400).json({ error: "Phone number is required" });
      }

      const existing = await storage.getBlacklistByPhone(phone);
      if (existing) {
        return res.status(400).json({ error: "Number already blocked" });
      }

      await storage.createBlacklist({
        phoneNumber: phone,
        reason: reason || "Manual block",
      });

      res.json({ success: true, message: "Number blocked" });
    } catch (error) {
      console.error("Block error:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  app.post("/api/blacklist/unblock", requireAuth, async (req: AuthRequest, res) => {
    try {
      const { phone } = req.body;

      if (!phone) {
        return res.status(400).json({ error: "Phone number is required" });
      }

      await storage.deleteBlacklist(phone);
      res.json({ success: true, message: "Number unblocked" });
    } catch (error) {
      console.error("Unblock error:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  app.delete("/api/blacklist/:id", requireAuth, async (req: AuthRequest, res) => {
    try {
      const { id } = req.params;
      await storage.deleteBlacklistById(id);
      res.json({ success: true, message: "Blocked number deleted" });
    } catch (error) {
      console.error("Delete blacklist error:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  app.get("/api/blacklist/export", requireAuth, async (req: AuthRequest, res) => {
    try {
      const blocked = await storage.getAllBlacklist();

      const csvData = [
        ["Phone Number", "Reason", "Blocked Date"],
        ...blocked.map(b => [
          b.phoneNumber,
          b.reason || "",
          b.createdAt.toISOString(),
        ])
      ];

      const csvContent = csvData.map(row => row.map(cell => `"${cell}"`).join(",")).join("\n");

      res.setHeader("Content-Type", "text/csv");
      res.setHeader("Content-Disposition", `attachment; filename="blocked_numbers_${new Date().toISOString().split('T')[0]}.csv"`);
      res.send(csvContent);
    } catch (error) {
      console.error("Export blacklist error:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  // ============================================
  // CSV Bulk Upload Route
  // ============================================

  app.post("/api/sms/bulk-upload", requireAuth, upload.single("file"), async (req: AuthRequest, res) => {
    try {
      const { message } = req.body;
      const user = req.user!;

      if (!req.file || !message) {
        return res.status(400).json({ error: "File and message are required" });
      }

      // Parse CSV
      const phones: string[] = [];
      const stream = Readable.from(req.file.buffer.toString());
      
      await new Promise((resolve, reject) => {
        stream
          .pipe(csv())
          .on("data", (row) => {
            if (row.phone) {
              phones.push(row.phone);
            }
          })
          .on("end", resolve)
          .on("error", reject);
      });

      if (phones.length === 0) {
        return res.status(400).json({ error: "No valid phone numbers found in CSV" });
      }

      // Get SMS rate
      const rateSetting = await storage.getSetting("sms_rate");
      const rate = rateSetting ? parseFloat(rateSetting.value) : 0.02;
      const totalCost = phones.length * rate;

      const balance = parseFloat(user.balance);
      if (balance < totalCost) {
        return res.status(400).json({ 
          error: `Insufficient balance. Need $${totalCost.toFixed(2)}, have $${balance.toFixed(2)}` 
        });
      }

      // Deduct balance
      await storage.updateUserBalance(user.id, balance - totalCost);

      // Create SMS logs for each phone
      let successCount = 0;
      for (const phone of phones) {
        // Skip blocked numbers
        const blocked = await storage.getBlacklistByPhone(phone);
        if (blocked) continue;

        await storage.createSmsLog({
          senderId: user.id,
          recipientNumber: phone,
          content: message,
          charCount: message.length,
          segmentCount: Math.ceil(message.length / 160),
          cost: rate.toString(),
          status: Math.random() > 0.1 ? "delivered" : "sent", // Simulate delivery
          isReply: false,
        });

        successCount++;
      }

      res.json({ 
        success: true, 
        message: `Sent to ${successCount} numbers`,
        count: successCount 
      });
    } catch (error) {
      console.error("Bulk upload error:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  // ============================================
  // User Management Routes (Admin/Super Admin)
  // ============================================

  app.get("/api/users", requireAuth, requireRole("管理员", "超级管理员"), async (req: AuthRequest, res) => {
    try {
      const users = await storage.getAllUsers();

      const userList = users.map(u => ({
        id: u.id,
        username: u.username,
        role: u.role,
        balance: parseFloat(u.balance),
        createdAt: u.createdAt.toISOString(),
      }));

      res.json(userList);
    } catch (error) {
      console.error("Get users error:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  app.post("/api/users", requireAuth, requireRole("管理员", "超级管理员"), async (req: AuthRequest, res) => {
    try {
      const { username, password, role, balance } = req.body;
      const currentUser = req.user!;

      if (!username || !password || !role) {
        return res.status(400).json({ error: "Username, password, and role are required" });
      }

      // Admin cannot create Super Admin
      if (currentUser.role === "管理员" && role === "超级管理员") {
        return res.status(403).json({ error: "Admins cannot create Super Admins" });
      }

      // Check if username exists
      const existing = await storage.getUserByUsername(username);
      if (existing) {
        return res.status(400).json({ error: "Username already exists" });
      }

      const hashedPassword = await hashPassword(password);
      const user = await storage.createUser({
        username,
        password: hashedPassword,
        role,
        balance: (balance || 0).toString(),
      });

      res.json({ 
        success: true,
        user: {
          id: user.id,
          username: user.username,
          role: user.role,
          balance: parseFloat(user.balance),
        }
      });
    } catch (error) {
      console.error("Create user error:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  app.delete("/api/users/:id", requireAuth, requireRole("管理员", "超级管理员"), async (req: AuthRequest, res) => {
    try {
      const { id } = req.params;
      const currentUser = req.user!;

      const userToDelete = await storage.getUser(id);
      if (!userToDelete) {
        return res.status(404).json({ error: "User not found" });
      }

      // Admin cannot delete Super Admin
      if (currentUser.role === "管理员" && userToDelete.role === "超级管理员") {
        return res.status(403).json({ error: "Admins cannot delete Super Admins" });
      }

      // Cannot delete self
      if (id === currentUser.id) {
        return res.status(400).json({ error: "Cannot delete your own account" });
      }

      await storage.deleteUser(id);
      res.json({ success: true, message: "User deleted" });
    } catch (error) {
      console.error("Delete user error:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  // ============================================
  // Admin Settings Routes (Super Admin Only)
  // ============================================

  app.post("/api/admin/adjust-balance", requireAuth, requireRole("超级管理员"), async (req: AuthRequest, res) => {
    try {
      const { amount, type } = req.body;
      const user = req.user!;

      if (typeof amount !== "number" || !type) {
        return res.status(400).json({ error: "Amount and type are required" });
      }

      const currentBalance = parseFloat(user.balance);
      const newBalance = type === "add" 
        ? currentBalance + amount 
        : currentBalance - amount;

      await storage.updateUserBalance(user.id, Math.max(0, newBalance));

      res.json({ 
        success: true, 
        balance: Math.max(0, newBalance),
        message: "Balance adjusted" 
      });
    } catch (error) {
      console.error("Adjust balance error:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  app.post("/api/admin/set-rate", requireAuth, requireRole("超级管理员"), async (req: AuthRequest, res) => {
    try {
      const { rate } = req.body;

      if (typeof rate !== "number" || rate < 0) {
        return res.status(400).json({ error: "Valid rate is required" });
      }

      await storage.setSetting("sms_rate", rate.toString());

      res.json({ 
        success: true,
        rate,
        message: "Rate updated" 
      });
    } catch (error) {
      console.error("Set rate error:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  app.get("/api/system/status", requireAuth, async (req: AuthRequest, res) => {
    try {
      // Mock system status - in production this would check actual service health
      res.json({
        api: true,
        smpp: true,
      });
    } catch (error) {
      console.error("System status error:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
