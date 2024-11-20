/*
  Warnings:

  - You are about to drop the column `agent_id` on the `entities` table. All the data in the column will be lost.
  - You are about to drop the column `user_id` on the `participants` table. All the data in the column will be lost.
  - You are about to drop the column `user_id` on the `properties` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[entity_id]` on the table `users` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `entity_id` to the `participants` table without a default value. This is not possible if the table is not empty.
  - Added the required column `entity_id` to the `users` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "InviteStatus" AS ENUM ('PENDING', 'ACCEPTED', 'DECLINED');

-- DropForeignKey
ALTER TABLE "entities" DROP CONSTRAINT "entities_agent_id_fkey";

-- DropForeignKey
ALTER TABLE "participants" DROP CONSTRAINT "participants_user_id_fkey";

-- DropForeignKey
ALTER TABLE "properties" DROP CONSTRAINT "properties_user_id_fkey";

-- AlterTable
ALTER TABLE "entities" DROP COLUMN "agent_id";

-- AlterTable
ALTER TABLE "participants" DROP COLUMN "user_id",
ADD COLUMN     "entity_id" INTEGER NOT NULL;

-- AlterTable
ALTER TABLE "properties" DROP COLUMN "user_id";

-- AlterTable
ALTER TABLE "users" ADD COLUMN     "entity_id" INTEGER NOT NULL,
ADD COLUMN     "invited_by_id" INTEGER;

-- CreateTable
CREATE TABLE "entity_connections" (
    "id" SERIAL NOT NULL,
    "uuid" UUID NOT NULL,
    "entity_id" INTEGER NOT NULL,
    "entity_of_id" INTEGER NOT NULL,
    "status" "InviteStatus" NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "deleted_at" TIMESTAMP(3),

    CONSTRAINT "entity_connections_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "property_accesses" (
    "id" SERIAL NOT NULL,
    "uuid" UUID NOT NULL,
    "property_id" INTEGER NOT NULL,
    "entity_id" INTEGER NOT NULL,
    "status" "InviteStatus" NOT NULL,

    CONSTRAINT "property_accesses_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "entity_connections_uuid_key" ON "entity_connections"("uuid");

-- CreateIndex
CREATE INDEX "entity_connections_uuid_idx" ON "entity_connections"("uuid");

-- CreateIndex
CREATE UNIQUE INDEX "property_accesses_uuid_key" ON "property_accesses"("uuid");

-- CreateIndex
CREATE INDEX "property_accesses_uuid_idx" ON "property_accesses"("uuid");

-- CreateIndex
CREATE UNIQUE INDEX "users_entity_id_key" ON "users"("entity_id");

-- AddForeignKey
ALTER TABLE "users" ADD CONSTRAINT "users_entity_id_fkey" FOREIGN KEY ("entity_id") REFERENCES "entities"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "users" ADD CONSTRAINT "users_invited_by_id_fkey" FOREIGN KEY ("invited_by_id") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "entity_connections" ADD CONSTRAINT "entity_connections_entity_id_fkey" FOREIGN KEY ("entity_id") REFERENCES "entities"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "entity_connections" ADD CONSTRAINT "entity_connections_entity_of_id_fkey" FOREIGN KEY ("entity_of_id") REFERENCES "entities"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "property_accesses" ADD CONSTRAINT "property_accesses_property_id_fkey" FOREIGN KEY ("property_id") REFERENCES "properties"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "property_accesses" ADD CONSTRAINT "property_accesses_entity_id_fkey" FOREIGN KEY ("entity_id") REFERENCES "entities"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "participants" ADD CONSTRAINT "participants_entity_id_fkey" FOREIGN KEY ("entity_id") REFERENCES "entities"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
