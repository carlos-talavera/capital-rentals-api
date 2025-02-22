-- DropForeignKey
ALTER TABLE "properties" DROP CONSTRAINT "properties_property_details_id_fkey";

-- AlterTable
ALTER TABLE "properties" ALTER COLUMN "property_details_id" DROP NOT NULL;

-- AddForeignKey
ALTER TABLE "properties" ADD CONSTRAINT "properties_property_details_id_fkey" FOREIGN KEY ("property_details_id") REFERENCES "property_details"("id") ON DELETE SET NULL ON UPDATE CASCADE;
