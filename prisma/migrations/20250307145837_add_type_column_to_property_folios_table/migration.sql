/*
  Warnings:

  - Added the required column `type` to the `property_folios` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "PropertyFolioType" AS ENUM ('OFFICIAL_REGISTRY', 'CADASTRAL', 'PARCEL');

-- AlterTable
ALTER TABLE "property_folios" ADD COLUMN     "type" "PropertyFolioType" NOT NULL;
