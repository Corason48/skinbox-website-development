import { drizzle } from 'drizzle-orm/node-postgres'
import { Pool } from 'pg'
import * as schema from './schema'

const globalForPg = globalThis as unknown as { skinBoxPool?: Pool }

const pool = globalForPg.skinBoxPool ?? new Pool({
  connectionString: process.env.DATABASE_URL,
  max: 5,
})

if (process.env.NODE_ENV !== 'production') globalForPg.skinBoxPool = pool

export const db = drizzle(pool, { schema })
