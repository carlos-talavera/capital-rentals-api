/*
  Warnings:

  - A unique constraint covering the columns `[property_detail_id]` on the table `entity_interests` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `property_detail_id` to the `entity_interests` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "entity_interests" ADD COLUMN     "property_detail_id" INTEGER NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "entity_interests_property_detail_id_key" ON "entity_interests"("property_detail_id");

-- AddForeignKey
ALTER TABLE "entity_interests" ADD CONSTRAINT "entity_interests_property_detail_id_fkey" FOREIGN KEY ("property_detail_id") REFERENCES "property_details"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
