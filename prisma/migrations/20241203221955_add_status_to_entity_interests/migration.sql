-- CreateEnum
CREATE TYPE "EntityInterestStatus" AS ENUM ('IN_PROGRESS', 'ARCHIVED', 'CLOSED');

-- AlterTable
ALTER TABLE "entity_interests" ADD COLUMN     "status" "EntityInterestStatus" NOT NULL DEFAULT 'IN_PROGRESS';
