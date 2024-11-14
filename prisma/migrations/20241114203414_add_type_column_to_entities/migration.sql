/*
  Warnings:

  - Added the required column `type` to the `entities` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "EntityType" AS ENUM ('AGENT', 'LEAD', 'OWNER');

-- AlterTable
ALTER TABLE "entities" ADD COLUMN     "type" "EntityType" NOT NULL;
