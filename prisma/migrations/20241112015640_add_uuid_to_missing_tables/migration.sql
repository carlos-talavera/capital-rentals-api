/*
  Warnings:

  - A unique constraint covering the columns `[uuid]` on the table `cities` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[uuid]` on the table `countries` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[uuid]` on the table `offers` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[uuid]` on the table `participants` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[uuid]` on the table `professions` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[uuid]` on the table `property_media` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[uuid]` on the table `states` will be added. If there are existing duplicate values, this will fail.
  - The required column `uuid` was added to the `cities` table with a prisma-level default value. This is not possible if the table is not empty. Please add this column as optional, then populate it before making it required.
  - The required column `uuid` was added to the `countries` table with a prisma-level default value. This is not possible if the table is not empty. Please add this column as optional, then populate it before making it required.
  - The required column `uuid` was added to the `offers` table with a prisma-level default value. This is not possible if the table is not empty. Please add this column as optional, then populate it before making it required.
  - The required column `uuid` was added to the `participants` table with a prisma-level default value. This is not possible if the table is not empty. Please add this column as optional, then populate it before making it required.
  - The required column `uuid` was added to the `professions` table with a prisma-level default value. This is not possible if the table is not empty. Please add this column as optional, then populate it before making it required.
  - The required column `uuid` was added to the `property_media` table with a prisma-level default value. This is not possible if the table is not empty. Please add this column as optional, then populate it before making it required.
  - The required column `uuid` was added to the `states` table with a prisma-level default value. This is not possible if the table is not empty. Please add this column as optional, then populate it before making it required.

*/
-- AlterTable
ALTER TABLE "cities" ADD COLUMN     "uuid" UUID NOT NULL;

-- AlterTable
ALTER TABLE "countries" ADD COLUMN     "uuid" UUID NOT NULL;

-- AlterTable
ALTER TABLE "offers" ADD COLUMN     "uuid" UUID NOT NULL;

-- AlterTable
ALTER TABLE "participants" ADD COLUMN     "uuid" UUID NOT NULL;

-- AlterTable
ALTER TABLE "professions" ADD COLUMN     "uuid" UUID NOT NULL;

-- AlterTable
ALTER TABLE "property_media" ADD COLUMN     "uuid" UUID NOT NULL;

-- AlterTable
ALTER TABLE "states" ADD COLUMN     "uuid" UUID NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "cities_uuid_key" ON "cities"("uuid");

-- CreateIndex
CREATE UNIQUE INDEX "countries_uuid_key" ON "countries"("uuid");

-- CreateIndex
CREATE UNIQUE INDEX "offers_uuid_key" ON "offers"("uuid");

-- CreateIndex
CREATE UNIQUE INDEX "participants_uuid_key" ON "participants"("uuid");

-- CreateIndex
CREATE UNIQUE INDEX "professions_uuid_key" ON "professions"("uuid");

-- CreateIndex
CREATE UNIQUE INDEX "property_media_uuid_key" ON "property_media"("uuid");

-- CreateIndex
CREATE UNIQUE INDEX "states_uuid_key" ON "states"("uuid");
