/*
  Warnings:

  - You are about to drop the column `model_id` on the `audit_logs` table. All the data in the column will be lost.
  - Added the required column `model_ids` to the `audit_logs` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "audit_logs" DROP COLUMN "model_id",
ADD COLUMN     "model_ids" JSONB NOT NULL,
ALTER COLUMN "original_data" SET DATA TYPE JSONB,
ALTER COLUMN "modified_data" SET DATA TYPE JSONB;
