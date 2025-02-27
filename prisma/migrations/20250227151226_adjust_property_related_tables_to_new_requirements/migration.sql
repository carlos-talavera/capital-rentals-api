/*
  Warnings:

  - The values [EXPIRED] on the enum `TransactionStatus` will be removed. If these variants are still used in the database, this will fail.
  - You are about to drop the column `expire_at` on the `transactions` table. All the data in the column will be lost.
  - Made the column `city_id` on table `addresses` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterEnum
BEGIN;
CREATE TYPE "TransactionStatus_new" AS ENUM ('DRAFT', 'IN_PROGRESS', 'RESERVED', 'CANCELED', 'CLOSED');
ALTER TABLE "transactions" ALTER COLUMN "status" DROP DEFAULT;
ALTER TABLE "transactions" ALTER COLUMN "status" TYPE "TransactionStatus_new" USING ("status"::text::"TransactionStatus_new");
ALTER TYPE "TransactionStatus" RENAME TO "TransactionStatus_old";
ALTER TYPE "TransactionStatus_new" RENAME TO "TransactionStatus";
DROP TYPE "TransactionStatus_old";
ALTER TABLE "transactions" ALTER COLUMN "status" SET DEFAULT 'DRAFT';
COMMIT;

-- DropForeignKey
ALTER TABLE "addresses" DROP CONSTRAINT "addresses_city_id_fkey";

-- DropForeignKey
ALTER TABLE "entities" DROP CONSTRAINT "entities_address_id_fkey";

-- AlterTable
ALTER TABLE "addresses" ALTER COLUMN "city_id" SET NOT NULL;

-- AlterTable
ALTER TABLE "entities" ALTER COLUMN "email" DROP NOT NULL,
ALTER COLUMN "address_id" DROP NOT NULL,
ALTER COLUMN "identity_number" DROP NOT NULL;

-- AlterTable
ALTER TABLE "transactions" DROP COLUMN "expire_at",
ADD COLUMN     "expire_date" DATE NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "publish_date" DATE NOT NULL DEFAULT CURRENT_TIMESTAMP;

-- AddForeignKey
ALTER TABLE "addresses" ADD CONSTRAINT "addresses_city_id_fkey" FOREIGN KEY ("city_id") REFERENCES "cities"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "entities" ADD CONSTRAINT "entities_address_id_fkey" FOREIGN KEY ("address_id") REFERENCES "addresses"("id") ON DELETE SET NULL ON UPDATE CASCADE;
