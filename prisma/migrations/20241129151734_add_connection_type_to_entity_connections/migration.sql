/*
  Warnings:

  - Added the required column `type` to the `entity_connections` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "ConnectionType" AS ENUM ('EMPLOYMENT', 'PARTNERSHIP');

-- AlterTable
ALTER TABLE "entity_connections" ADD COLUMN     "type" "ConnectionType" NOT NULL;
