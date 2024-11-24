-- DropIndex
DROP INDEX "properties_code_idx";

-- CreateIndex
CREATE INDEX "cities_deleted_at_idx" ON "cities"("deleted_at");

-- CreateIndex
CREATE INDEX "countries_deleted_at_idx" ON "countries"("deleted_at");

-- CreateIndex
CREATE INDEX "entities_deleted_at_idx" ON "entities"("deleted_at");

-- CreateIndex
CREATE INDEX "entity_connections_deleted_at_idx" ON "entity_connections"("deleted_at");

-- CreateIndex
CREATE INDEX "entity_interest_cities_deleted_at_idx" ON "entity_interest_cities"("deleted_at");

-- CreateIndex
CREATE INDEX "entity_interests_deleted_at_idx" ON "entity_interests"("deleted_at");

-- CreateIndex
CREATE INDEX "offers_deleted_at_idx" ON "offers"("deleted_at");

-- CreateIndex
CREATE INDEX "participants_deleted_at_idx" ON "participants"("deleted_at");

-- CreateIndex
CREATE INDEX "professions_deleted_at_idx" ON "professions"("deleted_at");

-- CreateIndex
CREATE INDEX "properties_code_deleted_at_idx" ON "properties"("code", "deleted_at");

-- CreateIndex
CREATE INDEX "property_accesses_deleted_at_idx" ON "property_accesses"("deleted_at");

-- CreateIndex
CREATE INDEX "property_details_deleted_at_idx" ON "property_details"("deleted_at");

-- CreateIndex
CREATE INDEX "property_media_deleted_at_idx" ON "property_media"("deleted_at");

-- CreateIndex
CREATE INDEX "states_deleted_at_idx" ON "states"("deleted_at");

-- CreateIndex
CREATE INDEX "transactions_deleted_at_idx" ON "transactions"("deleted_at");

-- CreateIndex
CREATE INDEX "users_deleted_at_idx" ON "users"("deleted_at");
