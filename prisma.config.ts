import { existsSync } from "node:fs";
import { config } from "dotenv";
import { defineConfig } from "prisma/config";

// Next.js loads .env.local before .env. Mirror that order for the Prisma CLI.
if (existsSync(".env.local")) {
  config({ path: ".env.local", override: false, quiet: true });
}
if (existsSync(".env")) {
  config({ path: ".env", override: false, quiet: true });
}

/**
 * Neon exposes two hosts for the same branch:
 *   ep-xxx-pooler.region.aws.neon.tech  (PgBouncer, used by the app)
 *   ep-xxx.region.aws.neon.tech         (direct, required by migrations)
 * If a dedicated direct URL is not supplied, derive it from the pooled one.
 */
function directDatabaseUrl(): string | undefined {
  const raw = process.env.DATABASE_URL_UNPOOLED ?? process.env.DATABASE_URL;

  if (!raw) {
    return undefined;
  }

  try {
    const url = new URL(raw);
    if (url.hostname.includes("-pooler.")) {
      url.hostname = url.hostname.replace("-pooler.", ".");
    }
    return url.toString();
  } catch {
    return raw;
  }
}

const directUrl = directDatabaseUrl();

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
    seed: "tsx prisma/seed.ts",
  },
  ...(directUrl ? { datasource: { url: directUrl } } : {}),
});
