import "dotenv/config";

import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";

const connectionString = process.env.DATABASE_URL!;

const pool = new Pool({
  connectionString,
});

const adapter = new PrismaPg(pool);

const prisma = new PrismaClient({
  adapter,
});

async function main() {
  const subjects = [
    {
      name: "Machine Learning",
      color: "#3B82F6",
    },
    {
      name: "Inference Engine",
      color: "#10B981",
    },
    {
      name: "Strivers SDE Sheet",
      color: "#F59E0B",
    },
    {
      name: "Research",
      color: "#EF4444",
    },
  ];

  for (const subject of subjects) {
    await prisma.subject.upsert({
      where: {
        name: subject.name,
      },
      update: {},
      create: subject,
    });
  }

  console.log("✅ Subjects added");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });