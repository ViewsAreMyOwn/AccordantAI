import { neon } from '@neondatabase/serverless'

let _db: ReturnType<typeof neon> | undefined

function db() {
  if (!_db) {
    if (!process.env.DATABASE_URL) throw new Error('DATABASE_URL is not set')
    _db = neon(process.env.DATABASE_URL)
  }
  return _db
}

export function sql(strings: TemplateStringsArray, ...params: unknown[]) {
  return db()(strings, ...params)
}
