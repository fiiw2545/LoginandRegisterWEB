/*
  Warnings:

  - You are about to drop the column `stockItemId` on the `OrderItem` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE "OrderItem" DROP CONSTRAINT "OrderItem_stockItemId_fkey";

-- AlterTable
ALTER TABLE "OrderItem" DROP COLUMN "stockItemId";

-- CreateTable
CREATE TABLE "OrderItemStock" (
    "id" TEXT NOT NULL,
    "orderItemId" TEXT NOT NULL,
    "stockItemId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "OrderItemStock_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "OrderItemStock_orderItemId_stockItemId_key" ON "OrderItemStock"("orderItemId", "stockItemId");

-- AddForeignKey
ALTER TABLE "OrderItemStock" ADD CONSTRAINT "OrderItemStock_orderItemId_fkey" FOREIGN KEY ("orderItemId") REFERENCES "OrderItem"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "OrderItemStock" ADD CONSTRAINT "OrderItemStock_stockItemId_fkey" FOREIGN KEY ("stockItemId") REFERENCES "StockItem"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
