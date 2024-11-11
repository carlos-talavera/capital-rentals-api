/*
  Warnings:

  - A unique constraint covering the columns `[entity_id]` on the table `entity_interests` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "entity_interests_entity_id_key" ON "entity_interests"("entity_id");
