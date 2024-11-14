/*
  Warnings:

  - Made the column `agent_id` on table `entities` required. This step will fail if there are existing NULL values in that column.

*/
-- DropForeignKey
ALTER TABLE "entities" DROP CONSTRAINT "entities_agent_id_fkey";

-- AlterTable
ALTER TABLE "entities" ALTER COLUMN "agent_id" SET NOT NULL;

-- AddForeignKey
ALTER TABLE "entities" ADD CONSTRAINT "entities_agent_id_fkey" FOREIGN KEY ("agent_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
