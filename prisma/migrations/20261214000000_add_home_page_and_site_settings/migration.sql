-- Admin-managed home page content, footer content, and social links.
--
-- Applied to the live database with `prisma db push`; this file is kept as a
-- reference so the migration history matches the schema.
CREATE TABLE IF NOT EXISTS "HomePageContent" (
    "id" INTEGER NOT NULL DEFAULT 1,
    "heroTitle" TEXT NOT NULL,
    "heroDescription" TEXT NOT NULL,
    "heroPrimaryLabel" TEXT NOT NULL,
    "heroPrimaryHref" TEXT NOT NULL,
    "heroSecondaryLabel" TEXT NOT NULL,
    "heroSecondaryHref" TEXT NOT NULL,
    "heroGallery" JSONB NOT NULL,
    "aboutIntro" TEXT NOT NULL,
    "aboutCtaLabel" TEXT NOT NULL,
    "aboutCtaHref" TEXT NOT NULL,
    "aboutFeatures" JSONB NOT NULL,
    "servicesLabel" TEXT NOT NULL,
    "servicesCtaLabel" TEXT NOT NULL,
    "servicesCtaHref" TEXT NOT NULL,
    "portfolioTitle" TEXT NOT NULL,
    "portfolioCtaLabel" TEXT NOT NULL,
    "portfolioCtaHref" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "HomePageContent_pkey" PRIMARY KEY ("id")
);

CREATE TABLE IF NOT EXISTS "SiteSettings" (
    "id" INTEGER NOT NULL DEFAULT 1,
    "footerTagline" TEXT NOT NULL,
    "footerEmail" TEXT NOT NULL,
    "footerPhone" TEXT NOT NULL,
    "footerBigText" TEXT NOT NULL,
    "footerBigTextHref" TEXT NOT NULL,
    "footerPoweredBy" TEXT NOT NULL,
    "footerCopyright" TEXT NOT NULL,
    "quickLinks" JSONB NOT NULL,
    "legalLinks" JSONB NOT NULL,
    "socialLinks" JSONB NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "SiteSettings_pkey" PRIMARY KEY ("id")
);
