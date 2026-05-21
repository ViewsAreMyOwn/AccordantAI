import type { Metadata } from 'next'
import ContactForm from './ContactForm'
import { Mail, Clock, MapPin } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Get in touch with Accordant AI Advisory. Book a 30-minute discovery call or ask us a question about AI strategy, governance or Microsoft Copilot readiness for your organisation.',
  alternates: { canonical: '/contact' },
}

const CONTACT_INFO = [
  { icon: Mail, label: 'Email', value: 'hello@accordantai.co.uk', href: 'mailto:hello@accordantai.co.uk' },
  { icon: Clock, label: 'Response time', value: 'Within one working day', href: null },
  { icon: MapPin, label: 'Location', value: 'United Kingdom', href: null },
]

export default function ContactPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-navy py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h1 className="text-4xl lg:text-5xl font-bold text-white mb-5 leading-tight">
              Let&apos;s have a straightforward conversation
            </h1>
            <p className="text-white/70 text-lg leading-relaxed">
              We start with listening. Tell us where you are with AI, what is driving the urgency, and what a successful outcome looks like. We will tell you honestly whether and how we can help.
            </p>
          </div>
        </div>
      </section>

      {/* Form + info */}
      <section className="bg-mist py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Contact info */}
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-navy mb-3">We are here to help</h2>
                <p className="text-slate-brand leading-relaxed text-sm">
                  Whether you have a specific project in mind or simply want to explore whether AI advisory is right for your organisation, we would be glad to hear from you.
                </p>
              </div>

              <div className="space-y-4">
                {CONTACT_INFO.map(item => (
                  <div key={item.label} className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-lg bg-oxford flex items-center justify-center shrink-0 mt-0.5">
                      <item.icon size={15} className="text-cyan" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-brand/60 font-medium mb-0.5">{item.label}</p>
                      {item.href ? (
                        <a href={item.href} className="text-navy font-medium text-sm hover:text-signal transition-colors">
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-navy font-medium text-sm">{item.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-oxford rounded-lg p-5">
                <p className="text-white/80 text-sm leading-relaxed mb-2">
                  A 30-minute call costs nothing. We listen to your situation and tell you honestly whether we can help — with no obligation and no hard sell.
                </p>
                <p className="text-white/50 text-xs">
                  Typical response time: within one working day.
                </p>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-2">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
