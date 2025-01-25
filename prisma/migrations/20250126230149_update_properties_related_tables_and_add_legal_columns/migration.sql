/*
  Warnings:

  - You are about to drop the column `city_id` on the `properties` table. All the data in the column will be lost.
  - You are about to drop the column `property_detail_id` on the `properties` table. All the data in the column will be lost.
  - You are about to drop the column `purposes` on the `properties` table. All the data in the column will be lost.
  - You are about to drop the column `address` on the `property_details` table. All the data in the column will be lost.
  - You are about to drop the column `age` on the `property_details` table. All the data in the column will be lost.
  - You are about to drop the column `air_conditioning` on the `property_details` table. All the data in the column will be lost.
  - You are about to drop the column `backyard` on the `property_details` table. All the data in the column will be lost.
  - You are about to drop the column `bathrooms` on the `property_details` table. All the data in the column will be lost.
  - You are about to drop the column `bedrooms` on the `property_details` table. All the data in the column will be lost.
  - You are about to drop the column `front_yard` on the `property_details` table. All the data in the column will be lost.
  - You are about to drop the column `furnishing` on the `property_details` table. All the data in the column will be lost.
  - You are about to drop the column `garage` on the `property_details` table. All the data in the column will be lost.
  - You are about to drop the column `neighborhood` on the `property_details` table. All the data in the column will be lost.
  - You are about to drop the column `parking_spots` on the `property_details` table. All the data in the column will be lost.
  - You are about to drop the column `pet_friendly` on the `property_details` table. All the data in the column will be lost.
  - You are about to drop the column `pool` on the `property_details` table. All the data in the column will be lost.
  - You are about to drop the column `square_meters` on the `property_details` table. All the data in the column will be lost.
  - You are about to drop the column `stories` on the `property_details` table. All the data in the column will be lost.
  - You are about to drop the column `terrace` on the `property_details` table. All the data in the column will be lost.
  - You are about to drop the column `type` on the `property_details` table. All the data in the column will be lost.
  - You are about to drop the column `zip_code` on the `property_details` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[property_details_id]` on the table `properties` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[address_id]` on the table `property_details` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[residential_property_details_id]` on the table `property_details` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `address_id` to the `entities` table without a default value. This is not possible if the table is not empty.
  - Added the required column `identity_number` to the `entities` table without a default value. This is not possible if the table is not empty.
  - Added the required column `property_details_id` to the `properties` table without a default value. This is not possible if the table is not empty.
  - Added the required column `fee_percentage` to the `transactions` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "PropertyUse" AS ENUM ('RESIDENTIAL', 'COMMERCIAL', 'INDUSTRIAL', 'MIXED', 'VACATION', 'LAND');

-- CreateEnum
CREATE TYPE "ResidentialPropertyType" AS ENUM ('HOUSE', 'APARTMENT');

-- DropForeignKey
ALTER TABLE "properties" DROP CONSTRAINT "properties_city_id_fkey";

-- DropForeignKey
ALTER TABLE "properties" DROP CONSTRAINT "properties_property_detail_id_fkey";

-- DropIndex
DROP INDEX "properties_code_deleted_at_idx";

-- DropIndex
DROP INDEX "properties_property_detail_id_key";

-- AlterTable
ALTER TABLE "entities" ADD COLUMN     "address_id" INTEGER NOT NULL,
ADD COLUMN     "identity_number" VARCHAR(20) NOT NULL;

-- AlterTable
ALTER TABLE "entity_interests" ADD COLUMN     "propertyUses" "PropertyUse"[];

-- AlterTable
ALTER TABLE "properties" DROP COLUMN "city_id",
DROP COLUMN "property_detail_id",
DROP COLUMN "purposes",
ADD COLUMN     "cadastral_number" VARCHAR(30),
ADD COLUMN     "cadastral_plan_url" VARCHAR(255),
ADD COLUMN     "lien_holder" VARCHAR(50),
ADD COLUMN     "mortgage_lien" BOOLEAN,
ADD COLUMN     "parcel_number" VARCHAR(50),
ADD COLUMN     "property_details_id" INTEGER NOT NULL,
ADD COLUMN     "uses" "PropertyUse"[];

-- AlterTable
ALTER TABLE "property_details" DROP COLUMN "address",
DROP COLUMN "age",
DROP COLUMN "air_conditioning",
DROP COLUMN "backyard",
DROP COLUMN "bathrooms",
DROP COLUMN "bedrooms",
DROP COLUMN "front_yard",
DROP COLUMN "furnishing",
DROP COLUMN "garage",
DROP COLUMN "neighborhood",
DROP COLUMN "parking_spots",
DROP COLUMN "pet_friendly",
DROP COLUMN "pool",
DROP COLUMN "square_meters",
DROP COLUMN "stories",
DROP COLUMN "terrace",
DROP COLUMN "type",
DROP COLUMN "zip_code",
ADD COLUMN     "address_id" INTEGER,
ADD COLUMN     "lot_square_meters" SMALLINT,
ADD COLUMN     "residential_property_details_id" INTEGER;

-- AlterTable
ALTER TABLE "transactions" ADD COLUMN     "fee_percentage" SMALLINT NOT NULL;

-- DropEnum
DROP TYPE "PropertyFurnishing";

-- DropEnum
DROP TYPE "PropertyPurpose";

-- DropEnum
DROP TYPE "PropertyType";

-- CreateTable
CREATE TABLE "addresses" (
    "id" SERIAL NOT NULL,
    "uuid" UUID NOT NULL,
    "city_id" INTEGER NOT NULL,
    "street" VARCHAR(70) NOT NULL,
    "street_number" VARCHAR(20) NOT NULL,
    "unit_number" VARCHAR(20),
    "neighborhood" VARCHAR(30) NOT NULL,
    "zip_code" VARCHAR(5) NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "deleted_at" TIMESTAMP(3),

    CONSTRAINT "addresses_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "property_folios" (
    "id" SERIAL NOT NULL,
    "uuid" UUID NOT NULL,
    "property_id" INTEGER NOT NULL,
    "folio" VARCHAR(50) NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "deleted_at" TIMESTAMP(3),

    CONSTRAINT "property_folios_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "residential_property_details" (
    "id" SERIAL NOT NULL,
    "uuid" UUID NOT NULL,
    "type" "ResidentialPropertyType",
    "bedrooms" SMALLINT,
    "bathrooms" SMALLINT,
    "closets" SMALLINT,
    "construction_square_meters" SMALLINT,
    "parking_square_meters" SMALLINT,
    "stories" SMALLINT,
    "floor" VARCHAR(20),
    "parking_spots" SMALLINT,
    "age" SMALLINT,
    "furnished" BOOLEAN,
    "pet_friendly" BOOLEAN,
    "air_conditioning" BOOLEAN,
    "backyard" BOOLEAN,
    "front_yard" BOOLEAN,
    "garage" BOOLEAN,
    "terrace" BOOLEAN,
    "pool" BOOLEAN,
    "dining_room" BOOLEAN,
    "kitchen" BOOLEAN,
    "gated" BOOLEAN,
    "alarm" BOOLEAN,
    "living_room" BOOLEAN,
    "tv_room" BOOLEAN,
    "sewage" BOOLEAN,
    "septic_tank" BOOLEAN,
    "service_area" BOOLEAN,
    "water_pump" BOOLEAN,
    "hot_water" BOOLEAN,
    "water_tank" BOOLEAN,
    "walled" BOOLEAN,
    "security_guard" BOOLEAN,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "deleted_at" TIMESTAMP(3),

    CONSTRAINT "residential_property_details_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "addresses_uuid_key" ON "addresses"("uuid");

-- CreateIndex
CREATE INDEX "addresses_deleted_at_idx" ON "addresses"("deleted_at");

-- CreateIndex
CREATE UNIQUE INDEX "property_folios_uuid_key" ON "property_folios"("uuid");

-- CreateIndex
CREATE INDEX "property_folios_folio_deleted_at_idx" ON "property_folios"("folio", "deleted_at");

-- CreateIndex
CREATE UNIQUE INDEX "residential_property_details_uuid_key" ON "residential_property_details"("uuid");

-- CreateIndex
CREATE INDEX "residential_property_details_deleted_at_idx" ON "residential_property_details"("deleted_at");

-- CreateIndex
CREATE UNIQUE INDEX "properties_property_details_id_key" ON "properties"("property_details_id");

-- CreateIndex
CREATE INDEX "properties_code_cadastral_number_parcel_number_deleted_at_idx" ON "properties"("code", "cadastral_number", "parcel_number", "deleted_at");

-- CreateIndex
CREATE UNIQUE INDEX "property_details_address_id_key" ON "property_details"("address_id");

-- CreateIndex
CREATE UNIQUE INDEX "property_details_residential_property_details_id_key" ON "property_details"("residential_property_details_id");

-- AddForeignKey
ALTER TABLE "addresses" ADD CONSTRAINT "addresses_city_id_fkey" FOREIGN KEY ("city_id") REFERENCES "cities"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "entities" ADD CONSTRAINT "entities_address_id_fkey" FOREIGN KEY ("address_id") REFERENCES "addresses"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "properties" ADD CONSTRAINT "properties_property_details_id_fkey" FOREIGN KEY ("property_details_id") REFERENCES "property_details"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "property_folios" ADD CONSTRAINT "property_folios_property_id_fkey" FOREIGN KEY ("property_id") REFERENCES "properties"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "property_details" ADD CONSTRAINT "property_details_address_id_fkey" FOREIGN KEY ("address_id") REFERENCES "addresses"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "property_details" ADD CONSTRAINT "property_details_residential_property_details_id_fkey" FOREIGN KEY ("residential_property_details_id") REFERENCES "residential_property_details"("id") ON DELETE SET NULL ON UPDATE CASCADE;
