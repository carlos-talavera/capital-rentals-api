/*
  Warnings:

  - Added the required column `updated_at` to the `property_accesses` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "property_accesses" ADD COLUMN     "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "deleted_at" TIMESTAMP(3),
ADD COLUMN     "updated_at" TIMESTAMP(3) NOT NULL;
