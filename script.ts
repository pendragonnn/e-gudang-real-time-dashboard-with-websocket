import { prisma } from "./lib/prisma";
import bcrypt from "bcrypt";

async function main() {
  console.log("=== Prisma Test Query ===");

  // Hash password
  const passwordHash = await bcrypt.hash("password123", 10);

  // 1. Create new user
  const user = await prisma.user.create({
    data: {
      email: "alice2@egudang.local",
      password: passwordHash,
      name: "Alice",
      role: "admin",
    },
  });

  console.log("Created user:", user);

  // 2. Create a test item
  const item = await prisma.item.create({
    data: {
      name: "Barang Contoh",
      stock: 20,
    },
  });

  console.log("Created item:", item);

  // 3. Create a test activity log
  const log = await prisma.activityLog.create({
    data: {
      message: "Percobaan: menambah user dan item",
    },
  });

  console.log("Created activity log:", log);

  // 4. Fetch ALL data to ensure queries work
  const allUsers = await prisma.user.findMany();
  const allItems = await prisma.item.findMany();
  const allLogs = await prisma.activityLog.findMany();

  console.log("\n=== DATA USERS ===");
  console.log(allUsers);

  console.log("\n=== DATA ITEMS ===");
  console.log(allItems);

  console.log("\n=== DATA LOGS ===");
  console.log(allLogs);
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error("Error:", e);
    await prisma.$disconnect();
    process.exit(1);
  });
