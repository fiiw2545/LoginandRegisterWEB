import { prisma } from "../lib/prisma.js";
import { StockStatus } from "../generated/prisma/client.js";

type GetStockParams = {
  status?: StockStatus;
  productId?: string;
};

//ดูstockทั้งหมด
export async function getAllStockItems(params: GetStockParams = {}) {
  const { status, productId } = params;

  return prisma.stockItem.findMany({
    where: {
      ...(status && {
        status,
      }),

      ...(productId && {
        productId,
      }),
    },

    include: {
      product: {
        select: {
          id: true,

          name: true,

          price: true,
        },
      },

      soldTo: {
        select: {
          id: true,

          username: true,

          email: true,
        },
      },
    },

    orderBy: {
      createdAt: "desc",
    },
  });
}
//ลบstock
export async function deleteStockItem(stockItemId: string) {
  const stockItem = await prisma.stockItem.findUnique({
    where: {
      id: stockItemId,
    },
  });

  if (!stockItem) {
    throw new Error("Stock item not found");
  }

  if (stockItem.status !== StockStatus.AVAILABLE) {
    throw new Error("Cannot delete sold stock item");
  }

  return prisma.stockItem.delete({
    where: {
      id: stockItemId,
    },
  });
  await prisma.stockHistory.create({
    data: {
      stockItemId,
      action: "DELETE",
      note: "Delete available stock",
    },
  });
}
//ประวัติstock
export async function getStockHistory(stockItemId: string) {
  return prisma.stockHistory.findMany({
    where: {
      stockItemId,
    },

    orderBy: {
      createdAt: "desc",
    },
  });
}
