import { NextRequest, NextResponse } from 'next/server'
import { sql } from '@/lib/db'

export async function POST(req: NextRequest) {
  const formData = await req.formData()
  const email = (formData.get('email') as string | null)?.trim()

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.redirect(new URL('/?newsletter=invalid', req.url))
  }

  try {
    await sql`
      INSERT INTO newsletter_subscribers (email)
      VALUES (${email})
      ON CONFLICT (email) DO UPDATE SET active = true
    `
    return NextResponse.redirect(new URL('/?newsletter=success', req.url))
  } catch {
    return NextResponse.redirect(new URL('/?newsletter=error', req.url))
  }
}
