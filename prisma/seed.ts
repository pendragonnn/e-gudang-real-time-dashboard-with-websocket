import { PrismaClient } from "@prisma/client";
import bcrypt from "bcrypt";

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await bcrypt.hash("admin123", 10);

  await prisma.user.upsert({
    where: { email: "admin@egudang.local" },
    update: {},
    create: {
      email: "admin@egudang.local",
      password: passwordHash,
      name: "Admin Gudang",
      role: "admin",
    },
  });

  console.log("Seed selesai: admin@egudang.local / admin123");
}

main().finally(() => prisma.$disconnect());
