// применяет schema.sql, затем seed.sql к базе по адресу DATABASE_URL. запуск: npm run db:init (после `npm run build`, либо через ts-node в dev-режиме)
import 'dotenv/config'
import { readFileSync } from 'fs'
import { join } from 'path'
import { Pool } from 'pg'

async function run() {
  const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: process.env.PGSSL === 'true' ? { rejectUnauthorized: false } : false
  })

  const schema = readFileSync(join(__dirname, 'schema.sql'), 'utf8')
  const seed = readFileSync(join(__dirname, 'seed.sql'), 'utf8')

  console.log('Applying schema.sql...')
  await pool.query(schema)

  console.log('Applying seed.sql...')
  await pool.query(seed)

  console.log('Done. Database initialized with schema + demo data.')
  await pool.end()
}

run().catch((err) => {
  console.error('DB init failed:', err.message || err.code || err.name || 'unknown error')
  process.exit(1)
})
