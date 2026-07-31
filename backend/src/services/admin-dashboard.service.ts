import { prisma } from "../lib/prisma.js";
import { OrderStatus } from "../generated/prisma/client.js";

export async function getDashboardStats() {
  const [
    totalUsers,
    totalProducts,
    totalOrders,
    totalRevenue,

    pendingOrders,
    paidOrders,
    completedOrders,
    cancelledOrders,

    lowStockProducts,
    topSellingProducts,
  ] = await Promise.all([
    prisma.user.count(),

    prisma.product.count(),

    prisma.order.count(),

    prisma.order.aggregate({
      where: {
        status: OrderStatus.COMPLETED,
      },

      _sum: {
        totalAmount: true,
      },
    }),
    prisma.order.count({
      where: {
        status: OrderStatus.PENDING,
      },
    }),

    prisma.order.count({
      where: {
        status: OrderStatus.PAID,
      },
    }),

    prisma.order.count({
      where: {
        status: OrderStatus.COMPLETED,
      },
    }),

    prisma.order.count({
      where: {
        status: OrderStatus.CANCELLED,
      },
    }),
    prisma.product.count({
      where: {
        stock: {
          lte: 5,
        },

        status: "ACTIVE",
      },
    }),
    prisma.orderItem.groupBy({
      by: ["productId", "productName"],

      where: {
        order: {
          status: OrderStatus.COMPLETED,
        },
      },

      _sum: {
        quantity: true,
        subtotal: true,
      },

      orderBy: {
        _sum: {
          quantity: "desc",
        },
      },

      take: 5,
    }),
  ]);

  return {
    totalUsers,
    totalProducts,
    totalOrders,

    totalRevenue: totalRevenue._sum.totalAmount ?? 0,

    orders: {
      pending: pendingOrders,
      paid: paidOrders,
      completed: completedOrders,
      cancelled: cancelledOrders,
    },
    lowStockProducts,
    topSellingProducts: topSellingProducts.map((item) => ({
      productId: item.productId,
      productName: item.productName,
      sold: item._sum.quantity ?? 0,
      revenue: item._sum.subtotal ?? 0,
    })),
  };
}
