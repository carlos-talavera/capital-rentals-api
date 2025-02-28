-- DropForeignKey
ALTER TABLE "entities" DROP CONSTRAINT "entities_profession_id_fkey";

-- AlterTable
ALTER TABLE "entities" ALTER COLUMN "profession_id" DROP NOT NULL;

-- AddForeignKey
ALTER TABLE "entities" ADD CONSTRAINT "entities_profession_id_fkey" FOREIGN KEY ("profession_id") REFERENCES "professions"("id") ON DELETE SET NULL ON UPDATE CASCADE;
