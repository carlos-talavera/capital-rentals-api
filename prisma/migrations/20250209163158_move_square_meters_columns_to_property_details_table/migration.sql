/*
  Warnings:

  - You are about to drop the column `construction_square_meters` on the `residential_property_details` table. All the data in the column will be lost.
  - You are about to drop the column `parking_square_meters` on the `residential_property_details` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "property_details" ADD COLUMN     "construction_square_meters" SMALLINT,
ADD COLUMN     "parking_square_meters" SMALLINT;

-- AlterTable
ALTER TABLE "residential_property_details" DROP COLUMN "construction_square_meters",
DROP COLUMN "parking_square_meters";
