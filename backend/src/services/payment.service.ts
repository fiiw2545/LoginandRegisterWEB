import { prisma } from "../lib/prisma.js";

export async function confirmPayment(orderId: string, userId: string) {
  console.log({
    orderId,
    userId,
  });
  const order = await prisma.order.findFirst({
    where: {
      id: orderId,
      userId,
    },
  });

  if (!order) {
    throw new Error("Order not found");
  }

  if (order.paymentStatus === "SUCCESS") {
    throw new Error("Order already paid");
  }

  return prisma.order.update({
    where: {
      id: orderId,
    },

    data: {
      paymentStatus: "SUCCESS",

      status: "PAID",
    },
  });
}
