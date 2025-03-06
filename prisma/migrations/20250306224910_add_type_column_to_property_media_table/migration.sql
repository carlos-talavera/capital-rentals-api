-- CreateEnum
CREATE TYPE "PropertyMediaType" AS ENUM ('IMAGE', 'DOCUMENT');

-- AlterTable
ALTER TABLE "property_media" ADD COLUMN     "type" "PropertyMediaType" NOT NULL DEFAULT 'IMAGE';
