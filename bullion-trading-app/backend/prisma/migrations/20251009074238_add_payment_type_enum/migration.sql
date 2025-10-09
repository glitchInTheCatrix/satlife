/*
  Warnings:

  - Changed the type of `type` on the `Payment` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- CreateEnum
CREATE TYPE "PaymentType" AS ENUM ('DEPOSIT', 'WITHDRAWAL', 'REFUND', 'FEE');

-- AlterTable
ALTER TABLE "Payment" DROP COLUMN "type",
ADD COLUMN     "type" "PaymentType" NOT NULL;
