-- DropForeignKey
ALTER TABLE "entities" DROP CONSTRAINT "entities_created_by_id_fkey";

-- AlterTable
ALTER TABLE "entities" ALTER COLUMN "created_by_id" DROP NOT NULL;

-- AddForeignKey
ALTER TABLE "entities" ADD CONSTRAINT "entities_created_by_id_fkey" FOREIGN KEY ("created_by_id") REFERENCES "entities"("id") ON DELETE SET NULL ON UPDATE CASCADE;
