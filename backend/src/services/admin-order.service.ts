import { prisma } from "../lib/prisma.js";
import {
  Prisma,
  OrderStatus,
  PaymentStatus,
} from "../generated/prisma/client.js";

type GetOrdersParams = {
  page?: number;
  limit?: number;
  status?: OrderStatus;
  paymentStatus?: PaymentStatus;
  search?: string;
};

export async function getAllOrders(params: GetOrdersParams = {}) {
  const { page = 1, limit = 20, status, paymentStatus, search } = params;

  const skip = (page - 1) * limit;

  const where: Prisma.OrderWhereInput = {
    ...(status && {
      status,
    }),

    ...(paymentStatus && {
      paymentStatus,
    }),

    ...(search && {
      OR: [
        {
          user: {
            username: {
              contains: search,
              mode: Prisma.QueryMode.insensitive,
            },
          },
        },

        {
          user: {
            email: {
              contains: search,
              mode: Prisma.QueryMode.insensitive,
            },
          },
        },

        {
          items: {
            some: {
              productName: {
                contains: search,
                mode: Prisma.QueryMode.insensitive,
              },
            },
          },
        },
      ],
    }),
  };

  const [orders, total] = await prisma.$transaction([
    prisma.order.findMany({
      where,

      include: {
        user: {
          select: {
            id: true,
            username: true,
            email: true,
          },
        },

        items: true,
      },

      orderBy: {
        createdAt: "desc",
      },

      skip,

      take: limit,
    }),

    prisma.order.count({
      where,
    }),
  ]);

  return {
    orders,

    pagination: {
      page,

      limit,

      total,

      totalPages: Math.ceil(total / limit),
    },
  };
}

export async function getOrderByIdForAdmin(orderId: string) {
  return prisma.order.findUnique({
    where: {
      id: orderId,
    },

    include: {
      user: {
        select: {
          id: true,
          username: true,
          email: true,
          role: true,
        },
      },

      items: {
        include: {
          product: true,

          stockAllocations: {
            include: {
              stockItem: true,
            },
          },
        },
      },
    },
  });
}

export async function updateOrderStatus(orderId: string, status: OrderStatus) {
  const order = await prisma.order.findUnique({
    where: {
      id: orderId,
    },
  });

  if (!order) {
    throw new Error("Order not found");
  }

  // State Transition Validation

  if (
    order.status === OrderStatus.PENDING &&
    status !== OrderStatus.CANCELLED
  ) {
    throw new Error("Pending order can only be cancelled by admin");
  }

  if (order.status === OrderStatus.PAID && status !== OrderStatus.COMPLETED) {
    throw new Error("Paid order can only be completed");
  }

  if (order.status === OrderStatus.COMPLETED) {
    throw new Error("Completed order cannot be changed");
  }

  if (order.status === OrderStatus.CANCELLED) {
    throw new Error("Cancelled order cannot be changed");
  }

  if (status === OrderStatus.COMPLETED) {
    await validateOrderStock(orderId);
    await allocateOrderStock(orderId);
  }

  return prisma.order.update({
    where: {
      id: orderId,
    },

    data: {
      status,
    },
  });
}

export async function validateOrderStock(orderId: string) {
  const order = await prisma.order.findUnique({
    where: {
      id: orderId,
    },

    include: {
      items: true,
    },
  });

  if (!order) {
    throw new Error("Order not found");
  }

  for (const item of order.items) {
    const stockItems = await prisma.stockItem.findMany({
      where: {
        productId: item.productId,
        status: "AVAILABLE",
      },

      take: item.quantity,
    });

    console.log({
      productName: item.productName,
      need: item.quantity,
      available: stockItems.length,
    });

    if (stockItems.length < item.quantity) {
      throw new Error(`Product "${item.productName}" has insufficient stock`);
    }
  }
}

export async function allocateOrderStock(orderId: string) {
  return prisma.$transaction(async (tx) => {
    const order = await tx.order.findUnique({
      where: {
        id: orderId,
      },

      include: {
        items: true,
      },
    });

    if (!order) {
      throw new Error("Order not found");
    }

    for (const item of order.items) {
      const stockItems = await tx.stockItem.findMany({
        where: {
          productId: item.productId,

          status: "AVAILABLE",
        },

        take: item.quantity,
      });

      if (stockItems.length < item.quantity) {
        throw new Error(`Product "${item.productName}" has insufficient stock`);
      }

      for (const stockItem of stockItems) {
        await tx.orderItemStock.create({
          data: {
            orderItemId: item.id,

            stockItemId: stockItem.id,
          },
        });

        await tx.stockItem.update({
          where: {
            id: stockItem.id,
          },

          data: {
            status: "SOLD",

            soldToId: order.userId,

            soldAt: new Date(),
          },
        });
        await tx.stockHistory.create({
          data: {
            stockItemId: stockItem.id,

            action: "SALE",

            note: `Order ${order.id}`,
          },
        });
      }
      await tx.product.update({
        where: {
          id: item.productId,
        },

        data: {
          stock: {
            decrement: item.quantity,
          },
        },
      });
    }

    return order;
  });
}

export async function restoreOrderStock(orderId: string) {
  return prisma.$transaction(async (tx) => {
    const order = await tx.order.findUnique({
      where: {
        id: orderId,
      },
      include: {
        items: {
          include: {
            stockAllocations: true,
          },
        },
      },
    });

    if (!order) {
      throw new Error("Order not found");
    }

    // วน OrderItem
    for (const item of order.items) {
      // คืนทุก StockItem
      for (const allocation of item.stockAllocations) {
        await tx.stockItem.update({
          where: {
            id: allocation.stockItemId,
          },
          data: {
            status: "AVAILABLE",
            soldToId: null,
            soldAt: null,
          },
        });

        await tx.stockHistory.create({
          data: {
            stockItemId: allocation.stockItemId,
            action: "RESTORE",
            note: `Restore order ${order.id}`,
          },
        });
      }

      // เพิ่ม Product.stock เพียงครั้งเดียว
      await tx.product.update({
        where: {
          id: item.productId,
        },
        data: {
          stock: {
            increment: item.quantity,
          },
        },
      });

      // ลบ Allocation เพียงครั้งเดียว
      await tx.orderItemStock.deleteMany({
        where: {
          orderItemId: item.id,
        },
      });
    }

    return order;
  });
}
