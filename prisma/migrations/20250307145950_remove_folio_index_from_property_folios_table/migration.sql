-- DropIndex
DROP INDEX "property_folios_folio_deleted_at_idx";

-- CreateIndex
CREATE INDEX "property_folios_deleted_at_idx" ON "property_folios"("deleted_at");
