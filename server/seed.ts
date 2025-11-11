import { storage } from "./storage";
import { hashPassword } from "./auth";

async function seed() {
  console.log("🌱 Seeding database...");

  try {
    // Create Super Admin user
    const existingAdmin = await storage.getUserByUsername("admin");
    
    if (!existingAdmin) {
      const hashedPassword = await hashPassword("admin123");
      await storage.createUser({
        username: "admin",
        password: hashedPassword,
        role: "超级管理员",
        balance: "500.00",
      });
      console.log("✅ Created Super Admin user (username: admin, password: admin123)");
    } else {
      console.log("ℹ️  Super Admin already exists");
    }

    // Create Manager user
    const existingManager = await storage.getUserByUsername("manager");
    
    if (!existingManager) {
      const hashedPassword = await hashPassword("manager123");
      await storage.createUser({
        username: "manager",
        password: hashedPassword,
        role: "管理员",
        balance: "250.00",
      });
      console.log("✅ Created Manager user (username: manager, password: manager123)");
    } else {
      console.log("ℹ️  Manager already exists");
    }

    // Create regular user
    const existingUser = await storage.getUserByUsername("user1");
    
    if (!existingUser) {
      const hashedPassword = await hashPassword("user123");
      await storage.createUser({
        username: "user1",
        password: hashedPassword,
        role: "用户",
        balance: "100.00",
      });
      console.log("✅ Created regular User (username: user1, password: user123)");
    } else {
      console.log("ℹ️  Regular user already exists");
    }

    // Set default SMS rate
    const rateSetting = await storage.getSetting("sms_rate");
    if (!rateSetting) {
      await storage.setSetting("sms_rate", "0.02");
      console.log("✅ Set default SMS rate: $0.02");
    } else {
      console.log("ℹ️  SMS rate already configured");
    }

    console.log("🎉 Database seeding completed!");
    console.log("\n📝 Default credentials:");
    console.log("   Super Admin - username: admin, password: admin123");
    console.log("   Manager     - username: manager, password: manager123");
    console.log("   User        - username: user1, password: user123");
    
    process.exit(0);
  } catch (error) {
    console.error("❌ Seeding failed:", error);
    process.exit(1);
  }
}

seed();
