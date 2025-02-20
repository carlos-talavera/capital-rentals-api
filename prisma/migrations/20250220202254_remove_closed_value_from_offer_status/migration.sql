/*
  Warnings:

  - The values [CLOSED] on the enum `OfferStatus` will be removed. If these variants are still used in the database, this will fail.

*/
-- AlterEnum
BEGIN;
CREATE TYPE "OfferStatus_new" AS ENUM ('IN_PROGRESS', 'ACCEPTED', 'REJECTED', 'CANCELED');
ALTER TABLE "offers" ALTER COLUMN "status" DROP DEFAULT;
ALTER TABLE "offers" ALTER COLUMN "status" TYPE "OfferStatus_new" USING ("status"::text::"OfferStatus_new");
ALTER TYPE "OfferStatus" RENAME TO "OfferStatus_old";
ALTER TYPE "OfferStatus_new" RENAME TO "OfferStatus";
DROP TYPE "OfferStatus_old";
ALTER TABLE "offers" ALTER COLUMN "status" SET DEFAULT 'IN_PROGRESS';
COMMIT;
