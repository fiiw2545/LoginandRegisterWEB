import {
  PrismaClient,
  ProductStatus,
  CategoryStatus,
  StockStatus,
} from "../src/generated/prisma/client.js";

const prisma = new PrismaClient();

async function main() {
  // Category
  const category = await prisma.category.upsert({
    where: {
      slug: "game-item",
    },

    update: {},

    create: {
      name: "Game Item",

      slug: "game-item",

      description: "Digital game products",

      status: CategoryStatus.ACTIVE,
    },
  });

  // Product

  const product = await prisma.product.create({
    data: {
      categoryId: category.id,

      name: "Steam Wallet 100 THB",

      slug: "steam-wallet-100",

      description: "Steam Wallet Code 100 บาท",

      price: 100,

      stock: 10,

      status: ProductStatus.ACTIVE,
    },
  });

  // Stock Item

  await prisma.stockItem.createMany({
    data: [
      {
        productId: product.id,
        data: "STEAM-AAAA-BBBB-100",
        status: StockStatus.AVAILABLE,
      },

      {
        productId: product.id,
        data: "STEAM-CCCC-DDDD-100",
        status: StockStatus.AVAILABLE,
      },
    ],
  });

  console.log("Seed completed");
}

main()
  .then(() => {
    console.log("Done");
  })

  .catch((e) => {
    console.error(e);

    process.exit(1);
  })

  .finally(async () => {
    await prisma.$disconnect();
  });
