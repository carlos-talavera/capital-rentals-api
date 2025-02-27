/*
  Warnings:

  - A unique constraint covering the columns `[phone]` on the table `properties` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterTable
ALTER TABLE "properties" ADD COLUMN     "phone" VARCHAR(16);

-- CreateIndex
CREATE UNIQUE INDEX "properties_phone_key" ON "properties"("phone");
