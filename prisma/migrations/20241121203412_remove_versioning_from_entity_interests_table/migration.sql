/*
  Warnings:

  - You are about to drop the column `previous_version_id` on the `entity_interests` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE "entity_interests" DROP CONSTRAINT "entity_interests_previous_version_id_fkey";

-- AlterTable
ALTER TABLE "entity_interests" DROP COLUMN "previous_version_id";
