/*
  Warnings:

  - Added the required column `created_by_id` to the `entities` table without a default value. This is not possible if the table is not empty.

*/
-- AlterEnum
ALTER TYPE "EntityType" ADD VALUE 'AGENCY';

-- AlterTable
ALTER TABLE "entities" ADD COLUMN     "avatar" VARCHAR(255),
ADD COLUMN     "created_by_id" INTEGER NOT NULL;

-- AddForeignKey
ALTER TABLE "entities" ADD CONSTRAINT "entities_created_by_id_fkey" FOREIGN KEY ("created_by_id") REFERENCES "entities"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
