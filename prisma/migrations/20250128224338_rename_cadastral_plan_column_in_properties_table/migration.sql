/*
  Warnings:

  - You are about to drop the column `cadastral_plan_url` on the `properties` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "properties" DROP COLUMN "cadastral_plan_url",
ADD COLUMN     "cadastral_plan" VARCHAR(255);
