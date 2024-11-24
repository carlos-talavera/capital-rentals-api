-- DropIndex
DROP INDEX "entities_uuid_idx";

-- DropIndex
DROP INDEX "entity_connections_uuid_idx";

-- DropIndex
DROP INDEX "entity_interests_uuid_idx";

-- DropIndex
DROP INDEX "properties_uuid_code_idx";

-- DropIndex
DROP INDEX "property_accesses_uuid_idx";

-- DropIndex
DROP INDEX "property_details_uuid_idx";

-- DropIndex
DROP INDEX "transactions_uuid_idx";

-- DropIndex
DROP INDEX "users_uuid_idx";

-- CreateIndex
CREATE INDEX "properties_code_idx" ON "properties"("code");
