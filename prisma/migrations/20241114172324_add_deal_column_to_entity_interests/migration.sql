/*
  Warnings:

  - Added the required column `deal` to the `entity_interests` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "entity_interests" ADD COLUMN     "deal" "TransactionType" NOT NULL;
