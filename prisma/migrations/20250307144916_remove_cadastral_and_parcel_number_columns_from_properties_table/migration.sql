/*
  Warnings:

  - You are about to drop the column `cadastral_number` on the `properties` table. All the data in the column will be lost.
  - You are about to drop the column `parcel_number` on the `properties` table. All the data in the column will be lost.

*/
-- DropIndex
DROP INDEX "properties_code_cadastral_number_parcel_number_deleted_at_idx";

-- AlterTable
ALTER TABLE "properties" DROP COLUMN "cadastral_number",
DROP COLUMN "parcel_number";

-- CreateIndex
CREATE INDEX "properties_code_deleted_at_idx" ON "properties"("code", "deleted_at");
