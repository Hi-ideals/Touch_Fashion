// Placeholder client logos. Only fills an empty table, so logos managed from the
// admin panel are never touched. Run on its own with: node prisma/seed-clients.js
const prisma = require("../src/shared/lib/prisma");

async function seedClients() {
  if (await prisma.client.count()) {
    console.log("Clients already present - skipped.");
    return;
  }
  await prisma.client.createMany({
    data: Array.from({ length: 8 }, (_, i) => ({
      name: `Sample Client ${i + 1}`,
      logo: `/images/clients-dummy/client-${i + 1}.svg`,
      sortOrder: i + 1,
    })),
  });
  console.log("Seeded 8 placeholder client logos.");
}

module.exports = seedClients;

if (require.main === module) {
  seedClients()
    .catch((e) => {
      console.error(e);
      process.exitCode = 1;
    })
    .finally(() => prisma.$disconnect());
}
