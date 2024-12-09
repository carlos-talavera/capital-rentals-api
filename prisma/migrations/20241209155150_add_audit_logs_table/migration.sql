-- CreateEnum
CREATE TYPE "ModelType" AS ENUM ('USER', 'ENTITY', 'ENTITY_CONNECTION', 'PROFESSION', 'ENTITY_INTEREST', 'ENTITY_INTEREST_CITY', 'PROPERTY', 'PROPERTY_MEDIA', 'PROPERTY_ACCESS', 'PROPERTY_DETAIL', 'CITY', 'STATE', 'COUNTRY', 'TRANSACTION', 'OFFER', 'PARTICIPANT');

-- CreateEnum
CREATE TYPE "Action" AS ENUM ('CREATE', 'UPDATE', 'DELETE');

-- CreateTable
CREATE TABLE "audit_logs" (
    "id" SERIAL NOT NULL,
    "uuid" UUID NOT NULL,
    "user_id" INTEGER NOT NULL,
    "model_id" INTEGER NOT NULL,
    "model_type" "ModelType" NOT NULL,
    "action" "Action" NOT NULL,
    "original_data" JSON NOT NULL,
    "modified_data" JSON NOT NULL,
    "timestamp" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "audit_logs_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "audit_logs_uuid_key" ON "audit_logs"("uuid");

-- CreateIndex
CREATE INDEX "audit_logs_user_id_model_type_timestamp_idx" ON "audit_logs"("user_id", "model_type", "timestamp");

-- AddForeignKey
ALTER TABLE "audit_logs" ADD CONSTRAINT "audit_logs_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
