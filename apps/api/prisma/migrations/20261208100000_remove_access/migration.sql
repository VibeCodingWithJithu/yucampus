-- "Remove access" for a person (decided 2026-12-08, docs/PRODUCT.md). Their history stays; they can be restored.
ALTER TABLE "users" ADD COLUMN "removed_at" TIMESTAMPTZ;
