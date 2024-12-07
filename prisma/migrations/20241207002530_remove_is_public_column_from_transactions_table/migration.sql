/*
  Warnings:

  - You are about to drop the column `is_public` on the `transactions` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "transactions" DROP COLUMN "is_public";
