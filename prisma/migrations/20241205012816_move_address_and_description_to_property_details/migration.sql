/*
  Warnings:

  - You are about to drop the column `address` on the `properties` table. All the data in the column will be lost.
  - You are about to drop the column `description` on the `properties` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "properties" DROP COLUMN "address",
DROP COLUMN "description";

-- AlterTable
ALTER TABLE "property_details" ADD COLUMN     "address" VARCHAR(70),
ADD COLUMN     "description" TEXT;
