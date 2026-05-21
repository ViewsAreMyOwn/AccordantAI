import { neon } from '@neondatabase/serverless'
import { readFileSync } from 'fs'

// Load .env.local
const envFile = readFileSync('.env.local', 'utf-8')
const match = envFile.match(/DATABASE_URL=(.+)/)
if (!match) { console.error('DATABASE_URL not found in .env.local'); process.exit(1) }

const sql = neon(match[1].trim())

console.log('Creating tables...')

await sql`
  CREATE TABLE IF NOT EXISTS contact_submissions (
    id SERIAL PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    company TEXT,
    role TEXT,
    message TEXT NOT NULL,
    newsletter BOOLEAN DEFAULT false,
    created_at TIMESTAMPTZ DEFAULT NOW()
  )
`
console.log('✓ contact_submissions')

await sql`
  CREATE TABLE IF NOT EXISTS newsletter_subscribers (
    id SERIAL PRIMARY KEY,
    email TEXT UNIQUE NOT NULL,
    name TEXT,
    subscribed_at TIMESTAMPTZ DEFAULT NOW(),
    active BOOLEAN DEFAULT true
  )
`
console.log('✓ newsletter_subscribers')
console.log('Done.')
