-- CreateEnum
CREATE TYPE "PropertyPurpose" AS ENUM ('RESIDENTIAL', 'COMMERCIAL', 'INDUSTRIAL', 'MIXED', 'VACATION', 'LAND');

-- AlterTable
ALTER TABLE "properties" ADD COLUMN     "purposes" "PropertyPurpose"[];
