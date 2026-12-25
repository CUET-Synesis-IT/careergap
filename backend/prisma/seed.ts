import { PrismaClient } from "@prisma/client";
import { seedDemoData } from "../src/services/demo-seed.service";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding CareerGap database...");

  const result = await seedDemoData(prisma);

  console.log(`Seeded ${result.careersCount} careers.`);
  console.log("Seeded demo accounts (USER, REVIEWER, SUPER_ADMIN).");
  if (result.seededSampleAnalyses) {
    console.log("Seeded sample resume and analyses (1 COMPLETED, 1 OPEN for review).");
  } else {
    console.log("Sample analyses already exist; skipped.");
  }
}

main()
  .catch((error) => {
    console.error("Seed failed:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
