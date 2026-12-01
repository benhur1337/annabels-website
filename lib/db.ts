import postgres from "postgres";

declare global {
  // Reused across HMR reloads so dev doesn't exhaust the connection pool.
  var __annabelsSql: postgres.Sql | undefined;
}

function connect() {
  const url = process.env.DATABASE_URL;

  if (!url) {
    throw new Error(
      "DATABASE_URL is not set. Add a Postgres connection string to your environment.",
    );
  }

  return postgres(url, { max: 5, idle_timeout: 20 });
}

export const sql: postgres.Sql = globalThis.__annabelsSql ?? connect();

if (process.env.NODE_ENV !== "production") {
  globalThis.__annabelsSql = sql;
}

/** Idempotent — safe to run on every deploy. */
export async function migrate() {
  await sql`
    CREATE TABLE IF NOT EXISTS posts (
      id              uuid PRIMARY KEY DEFAULT gen_random_uuid(),
      slug            text UNIQUE NOT NULL,
      title           text NOT NULL,
      excerpt         text NOT NULL DEFAULT '',
      category        text NOT NULL DEFAULT '',
      content         text NOT NULL DEFAULT '',
      cover_image     text,
      cover_alt       text NOT NULL DEFAULT '',
      reading_minutes integer NOT NULL DEFAULT 1,
      published       boolean NOT NULL DEFAULT false,
      published_at    timestamptz,
      created_at      timestamptz NOT NULL DEFAULT now(),
      updated_at      timestamptz NOT NULL DEFAULT now()
    )
  `;
  await sql`CREATE INDEX IF NOT EXISTS posts_published_at_idx ON posts (published, published_at DESC)`;
  await sql`
    CREATE TABLE IF NOT EXISTS fun_run_registrations (
      id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
      fingerprint text UNIQUE NOT NULL,
      created_at timestamptz NOT NULL DEFAULT now(),
      email text NOT NULL,
      runner_count integer NOT NULL CHECK (runner_count > 0),
      roster bytea NOT NULL,
      receipt bytea,
      receipt_type text,
      confirmation_sent boolean NOT NULL DEFAULT false
    )
  `;
}
