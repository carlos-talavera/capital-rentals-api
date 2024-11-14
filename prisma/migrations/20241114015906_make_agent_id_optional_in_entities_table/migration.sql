-- DropForeignKey
ALTER TABLE "entities" DROP CONSTRAINT "entities_agent_id_fkey";

-- AlterTable
ALTER TABLE "entities" ALTER COLUMN "agent_id" DROP NOT NULL;

-- AddForeignKey
ALTER TABLE "entities" ADD CONSTRAINT "entities_agent_id_fkey" FOREIGN KEY ("agent_id") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;
