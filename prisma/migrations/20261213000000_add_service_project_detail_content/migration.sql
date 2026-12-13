-- Admin-managed detail page content.
--
-- These columns were originally added to the live database with `prisma db push`
-- and are recorded here so the migration history matches the schema.
ALTER TABLE "Service" ADD COLUMN IF NOT EXISTS "detailContent" JSONB;
ALTER TABLE "PortfolioProject" ADD COLUMN IF NOT EXISTS "detailContent" JSONB;
ALTER TABLE "PortfolioProject" ADD COLUMN IF NOT EXISTS "detailOrder" INTEGER;
