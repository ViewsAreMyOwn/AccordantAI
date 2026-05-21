'use server'

import { sql } from '@/lib/db'
import { z } from 'zod'

const ContactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  company: z.string().optional(),
  role: z.string().optional(),
  message: z.string().min(10, 'Please provide a message of at least 10 characters'),
  newsletter: z.boolean().optional().default(false),
})

export type ContactFormState = {
  success: boolean
  error?: string
  fieldErrors?: Record<string, string[]>
}

export async function submitContact(
  _prev: ContactFormState,
  formData: FormData
): Promise<ContactFormState> {
  const raw = {
    name: formData.get('name') as string,
    email: formData.get('email') as string,
    company: formData.get('company') as string | undefined,
    role: formData.get('role') as string | undefined,
    message: formData.get('message') as string,
    newsletter: formData.get('newsletter') === 'on',
  }

  const result = ContactSchema.safeParse(raw)
  if (!result.success) {
    return {
      success: false,
      fieldErrors: result.error.flatten().fieldErrors as Record<string, string[]>,
    }
  }

  const { name, email, company, role, message, newsletter } = result.data

  try {
    await sql`
      INSERT INTO contact_submissions (name, email, company, role, message, newsletter)
      VALUES (${name}, ${email}, ${company ?? null}, ${role ?? null}, ${message}, ${newsletter})
    `

    if (newsletter) {
      await sql`
        INSERT INTO newsletter_subscribers (email, name)
        VALUES (${email}, ${name})
        ON CONFLICT (email) DO UPDATE SET active = true
      `
    }

    return { success: true }
  } catch {
    return { success: false, error: 'Something went wrong. Please try again or email us directly.' }
  }
}
