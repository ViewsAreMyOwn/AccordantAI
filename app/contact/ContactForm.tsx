'use client'

import { useActionState } from 'react'
import { submitContact, type ContactFormState } from '@/actions/contact'
import { CheckCircle2, AlertCircle, Loader2 } from 'lucide-react'
import { cn } from '@/lib/utils'

const INITIAL_STATE: ContactFormState = { success: false }

const ROLES = [
  'Chief Executive',
  'Chief Financial Officer',
  'Chief Operating Officer',
  'Chief Technology Officer',
  'Chief Information Officer',
  'IT Director',
  'Data Protection Officer',
  'General Counsel',
  'HR / People Director',
  'Board Director / Non-Executive',
  'Procurement / Commercial',
  'Other',
]

export default function ContactForm() {
  const [state, action, pending] = useActionState(submitContact, INITIAL_STATE)

  if (state.success) {
    return (
      <div className="bg-white rounded-xl border border-cloud p-10 flex flex-col items-center text-center">
        <div className="w-14 h-14 rounded-full bg-cyan/10 flex items-center justify-center mb-5">
          <CheckCircle2 size={28} className="text-cyan" />
        </div>
        <h3 className="text-navy font-bold text-xl mb-2">Message received</h3>
        <p className="text-slate-brand leading-relaxed max-w-md">
          Thank you for getting in touch. We will review your message and respond within one working day. If your matter is urgent, please email us directly at{' '}
          <a href="mailto:hello@accordantai.co.uk" className="text-signal underline">
            hello@accordantai.co.uk
          </a>
          .
        </p>
      </div>
    )
  }

  return (
    <form action={action} className="bg-white rounded-xl border border-cloud p-8 space-y-5">
      <div className="grid sm:grid-cols-2 gap-5">
        <Field
          label="Full name"
          name="name"
          type="text"
          placeholder="Jane Smith"
          required
          error={state.fieldErrors?.name?.[0]}
        />
        <Field
          label="Work email"
          name="email"
          type="email"
          placeholder="jane@company.co.uk"
          required
          error={state.fieldErrors?.email?.[0]}
        />
      </div>
      <div className="grid sm:grid-cols-2 gap-5">
        <Field
          label="Company"
          name="company"
          type="text"
          placeholder="Acme Ltd"
          error={state.fieldErrors?.company?.[0]}
        />
        <SelectField
          label="Your role"
          name="role"
          options={ROLES}
          error={state.fieldErrors?.role?.[0]}
        />
      </div>
      <Field
        label="How can we help?"
        name="message"
        type="textarea"
        placeholder="Tell us about your organisation, your AI ambitions, and what is driving your interest in advisory support."
        required
        rows={5}
        error={state.fieldErrors?.message?.[0]}
      />

      <div className="flex items-start gap-3">
        <input
          type="checkbox"
          name="newsletter"
          id="newsletter"
          className="mt-1 w-4 h-4 accent-cyan rounded border-cloud"
        />
        <label htmlFor="newsletter" className="text-sm text-slate-brand leading-relaxed cursor-pointer">
          Subscribe to our monthly insights — AI governance, strategy and adoption thinking for UK leaders. No spam, unsubscribe anytime.
        </label>
      </div>

      {state.error && (
        <div className="flex items-start gap-2 p-4 bg-red-50 border border-red-200 rounded-lg">
          <AlertCircle size={16} className="text-red-500 mt-0.5 flex-shrink-0" />
          <p className="text-red-700 text-sm">{state.error}</p>
        </div>
      )}

      <button
        type="submit"
        disabled={pending}
        className={cn(
          'w-full py-3.5 rounded bg-navy text-white font-semibold text-sm transition-all flex items-center justify-center gap-2',
          pending ? 'opacity-70 cursor-not-allowed' : 'hover:bg-oxford'
        )}
      >
        {pending ? (
          <>
            <Loader2 size={16} className="animate-spin" />
            Sending…
          </>
        ) : (
          'Send message'
        )}
      </button>

      <p className="text-center text-xs text-slate-brand/50">
        We will respond within one working day. Your data is handled in accordance with our{' '}
        <a href="/privacy" className="underline hover:text-slate-brand transition-colors">
          privacy policy
        </a>
        .
      </p>
    </form>
  )
}

interface FieldProps {
  label: string
  name: string
  type: 'text' | 'email' | 'textarea'
  placeholder?: string
  required?: boolean
  rows?: number
  error?: string
}

function Field({ label, name, type, placeholder, required, rows = 4, error }: FieldProps) {
  const base =
    'w-full px-4 py-2.5 rounded border text-navy text-sm placeholder:text-slate-brand/40 focus:outline-none focus:ring-1 focus:ring-cyan transition-colors'
  const borderClass = error ? 'border-red-300 bg-red-50' : 'border-cloud bg-mist focus:border-cyan'

  return (
    <div className="space-y-1.5">
      <label className="block text-xs font-semibold text-navy/70 tracking-wide">
        {label} {required && <span className="text-red-400">*</span>}
      </label>
      {type === 'textarea' ? (
        <textarea
          name={name}
          placeholder={placeholder}
          required={required}
          rows={rows}
          className={cn(base, borderClass, 'resize-none')}
        />
      ) : (
        <input
          type={type}
          name={name}
          placeholder={placeholder}
          required={required}
          className={cn(base, borderClass)}
        />
      )}
      {error && <p className="text-red-500 text-xs">{error}</p>}
    </div>
  )
}

function SelectField({
  label,
  name,
  options,
  error,
}: {
  label: string
  name: string
  options: string[]
  error?: string
}) {
  return (
    <div className="space-y-1.5">
      <label className="block text-xs font-semibold text-navy/70 tracking-wide">{label}</label>
      <select
        name={name}
        className={cn(
          'w-full px-4 py-2.5 rounded border text-navy text-sm bg-mist focus:outline-none focus:ring-1 focus:ring-cyan transition-colors',
          error ? 'border-red-300' : 'border-cloud focus:border-cyan'
        )}
      >
        <option value="">Select…</option>
        {options.map(o => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
      {error && <p className="text-red-500 text-xs">{error}</p>}
    </div>
  )
}
