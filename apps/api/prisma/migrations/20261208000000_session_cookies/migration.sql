-- Sign out when the browser closes unless "Keep me signed in" was ticked (decided 2026-12-08, docs/PRODUCT.md).
-- Sessions that already exist were all 30-day ones, so they stay persistent.
ALTER TABLE "refresh_tokens" ADD COLUMN "persistent" BOOLEAN NOT NULL DEFAULT false;
UPDATE "refresh_tokens" SET "persistent" = true;
