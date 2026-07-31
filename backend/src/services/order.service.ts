import { prisma } from "../lib/prisma.js";
import { Prisma } from "../generated/prisma/client.js";

type CreateOrderItemInput = {
  productId: string;
  quantity: number;
};

export async function createOrder(
  userId: string,
  items: CreateOrderItemInput[],
) {
  if (!items.length) {
    throw new Error("ไม่มีสินค้า");
  }

  return await prisma.$transaction(async (tx) => {
    let totalAmount = new Prisma.Decimal(0);

    const orderItems = [];

    for (const item of items) {
      const product = await tx.product.findUnique({
        where: {
          id: item.productId,
        },
      });

      if (!product) {
        throw new Error(`ไม่พบสินค้า ${item.productId}`);
      }

      if (product.stock < item.quantity) {
        throw new Error(`สินค้า ${product.name} ไม่เพียงพอ`);
      }

      const subtotal = product.price.mul(item.quantity);

      totalAmount = totalAmount.add(subtotal);

      orderItems.push({
        productId: product.id,
        productName: product.name,
        quantity: item.quantity,
        price: product.price,
        subtotal,
      });

      // ลด Stock ย้ายไปทำตอน Allocate StockItem
    }

    const order = await tx.order.create({
      data: {
        userId,

        totalAmount,

        items: {
          create: orderItems,
        },
      },

      include: {
        items: true,
      },
    });

    return order;
  });
}

export async function getOrdersByUserId(userId: string) {
  return prisma.order.findMany({
    where: {
      userId,
    },

    include: {
      items: true,
    },

    orderBy: {
      createdAt: "desc",
    },
  });
}

export async function getOrderById(orderId: string, userId: string) {
  return prisma.order.findFirst({
    where: {
      id: orderId,

      // ป้องกัน User ดู Order คนอื่น
      userId,
    },

    include: {
      items: true,
    },
  });
}

export async function getCustomerOrderCodes(orderId: string, userId: string) {
  const order = await prisma.order.findFirst({
    where: {
      id: orderId,
      userId,
    },

    include: {
      items: {
        include: {
          stockAllocations: {
            include: {
              stockItem: true,
            },
          },
        },
      },
    },
  });

  if (!order) {
    throw new Error("Order not found");
  }

  if (order.status !== "COMPLETED") {
    throw new Error("Order is not completed");
  }

  return {
    orderId: order.id,

    status: order.status,

    paymentStatus: order.paymentStatus,

    items: order.items.map((item) => ({
      productName: item.productName,

      quantity: item.quantity,

      codes: item.stockAllocations.map(
        (allocation) => allocation.stockItem.data,
      ),
    })),
  };
}
