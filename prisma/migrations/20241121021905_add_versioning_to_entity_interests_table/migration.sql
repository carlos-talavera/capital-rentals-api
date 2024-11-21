-- AlterTable
ALTER TABLE "entity_interests" ADD COLUMN     "previous_version_id" INTEGER;

-- AddForeignKey
ALTER TABLE "entity_interests" ADD CONSTRAINT "entity_interests_previous_version_id_fkey" FOREIGN KEY ("previous_version_id") REFERENCES "entity_interests"("id") ON DELETE SET NULL ON UPDATE CASCADE;
