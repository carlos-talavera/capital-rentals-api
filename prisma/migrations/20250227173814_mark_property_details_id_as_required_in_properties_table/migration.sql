/*
  Warnings:

  - Made the column `property_details_id` on table `properties` required. This step will fail if there are existing NULL values in that column.

*/
-- DropForeignKey
ALTER TABLE "properties" DROP CONSTRAINT "properties_property_details_id_fkey";

-- AlterTable
ALTER TABLE "properties" ALTER COLUMN "property_details_id" SET NOT NULL;

-- AddForeignKey
ALTER TABLE "properties" ADD CONSTRAINT "properties_property_details_id_fkey" FOREIGN KEY ("property_details_id") REFERENCES "property_details"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
