import { PrismaClient, LocationType } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const base = [
    { name: 'Depósito', type: LocationType.WAREHOUSE },
    { name: 'Vidriera', type: LocationType.SHOWCASE },
  ];

  for (const loc of base) {
    await prisma.location.upsert({
      where: { name_type: { name: loc.name, type: loc.type } },
      update: {},
      create: loc,
    });
  }
}

main()
  .finally(async () => prisma.$disconnect());
