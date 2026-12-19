-- Terms of Use and Privacy Policy acceptance at first sign-in (decided 2026-12-19, docs/PRODUCT.md).
ALTER TABLE "users" ADD COLUMN "terms_version" TEXT;
ALTER TABLE "users" ADD COLUMN "terms_accepted_at" TIMESTAMPTZ;
