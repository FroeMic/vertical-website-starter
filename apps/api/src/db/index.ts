import postgres from "postgres"

import type { ApiEnv } from "@/env"

let sql: ReturnType<typeof postgres> | null = null

export function createDatabaseClient(env: ApiEnv) {
  if (sql) {
    return sql
  }

  sql = postgres(env.DATABASE_URL, {
    max: 1,
    connect_timeout: 5,
  })

  return sql
}

export async function pingDatabase(env: ApiEnv) {
  const client = createDatabaseClient(env)

  const row = await client`select current_database() as db`
  return row[0]?.db ?? "unknown"
}
