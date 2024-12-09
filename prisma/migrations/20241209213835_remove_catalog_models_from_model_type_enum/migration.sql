/*
  Warnings:

  - The values [PROFESSION,CITY,STATE,COUNTRY] on the enum `ModelType` will be removed. If these variants are still used in the database, this will fail.

*/
-- AlterEnum
BEGIN;
CREATE TYPE "ModelType_new" AS ENUM ('USER', 'ENTITY', 'ENTITY_CONNECTION', 'ENTITY_INTEREST', 'ENTITY_INTEREST_CITY', 'PROPERTY', 'PROPERTY_MEDIA', 'PROPERTY_ACCESS', 'PROPERTY_DETAIL', 'TRANSACTION', 'OFFER', 'PARTICIPANT');
ALTER TABLE "audit_logs" ALTER COLUMN "model_type" TYPE "ModelType_new" USING ("model_type"::text::"ModelType_new");
ALTER TYPE "ModelType" RENAME TO "ModelType_old";
ALTER TYPE "ModelType_new" RENAME TO "ModelType";
DROP TYPE "ModelType_old";
COMMIT;
