import { migrate, sql } from "../lib/db";

async function main() {
  await migrate();
  console.log("Migration complete.");
  await sql.end();
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
