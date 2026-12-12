import { existsSync } from "node:fs";

import { PrismaNeon } from "@prisma/adapter-neon";
import { neonConfig } from "@neondatabase/serverless";
import { config } from "dotenv";
import ws from "ws";

import { PrismaClient } from "../src/generated/prisma/client";

if (existsSync(".env.local")) {
  config({ path: ".env.local", override: false, quiet: true });
}
if (existsSync(".env")) {
  config({ path: ".env", override: false, quiet: true });
}

const raw = process.env.DATABASE_URL_UNPOOLED ?? process.env.DATABASE_URL;

if (!raw) {
  throw new Error("DATABASE_URL is not set.");
}

const url = new URL(raw);
if (url.hostname.includes("-pooler.")) {
  url.hostname = url.hostname.replace("-pooler.", ".");
}

if (typeof WebSocket === "undefined") {
  neonConfig.webSocketConstructor = ws;
}

const prisma = new PrismaClient({
  adapter: new PrismaNeon({ connectionString: url.toString() }),
});

async function main() {
  const tables = await prisma.$queryRaw<
    Array<{ table_name: string }>
  >`SELECT table_name::text AS table_name FROM information_schema.tables WHERE table_schema = 'public' ORDER BY table_name`;

  if (tables.length === 0) {
    console.log("Public schema is empty.");
    return;
  }

  console.log(`Public tables (${tables.length}):`);

  for (const { table_name } of tables) {
    const rows = await prisma.$queryRawUnsafe<Array<{ count: bigint }>>(
      `SELECT COUNT(*)::bigint AS count FROM "${table_name.replaceAll('"', '""')}"`,
    );
    console.log(`- ${table_name}: ${rows[0]?.count ?? 0} rows`);
  }
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
