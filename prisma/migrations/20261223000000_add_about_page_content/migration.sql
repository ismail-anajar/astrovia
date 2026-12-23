-- Admin-managed about page content.
--
-- Applied to the live database with `prisma db push`; this file is kept as a
-- reference so the migration history matches the schema.
CREATE TABLE IF NOT EXISTS "AboutPageContent" (
    "id" INTEGER NOT NULL DEFAULT 1,
    "heroTitle" TEXT NOT NULL,
    "heroLede" TEXT NOT NULL,
    "workImages" JSONB NOT NULL,
    "approachEyebrow" TEXT NOT NULL,
    "approachTitle" TEXT NOT NULL,
    "approachDescription" TEXT NOT NULL,
    "approachFeatures" JSONB NOT NULL,
    "approachCapabilities" JSONB NOT NULL,
    "teamEyebrow" TEXT NOT NULL,
    "teamTitle" TEXT NOT NULL,
    "teamCtaLabel" TEXT NOT NULL,
    "teamCtaHref" TEXT NOT NULL,
    "teamImages" JSONB NOT NULL,
    "historyTitle" TEXT NOT NULL,
    "historyTitleMobile" TEXT NOT NULL,
    "historyCtaLabel" TEXT NOT NULL,
    "historyCtaHref" TEXT NOT NULL,
    "historyImages" JSONB NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "AboutPageContent_pkey" PRIMARY KEY ("id")
);
