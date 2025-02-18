/*
  Warnings:

  - You are about to drop the column `status` on the `entity_interests` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "entity_interests" DROP COLUMN "status";

-- DropEnum
DROP TYPE "EntityInterestStatus";
