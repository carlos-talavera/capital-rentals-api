-- CreateEnum
CREATE TYPE "Language" AS ENUM ('SPANISH');

-- AlterTable
ALTER TABLE "users" ADD COLUMN     "language" "Language" NOT NULL DEFAULT 'SPANISH';
