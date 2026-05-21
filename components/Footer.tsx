import Link from 'next/link'
import { Mail, ArrowRight } from 'lucide-react'

function LinkedInIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
    </svg>
  )
}

const SERVICES = [
  { href: '/services#ai-strategy', label: 'AI Strategy & Roadmap' },
  { href: '/services#governance', label: 'Governance & Risk' },
  { href: '/services#copilot', label: 'Microsoft Copilot Readiness' },
  { href: '/services#procurement', label: 'AI Procurement Advisory' },
  { href: '/services#adoption', label: 'Adoption & Change' },
  { href: '/services#board', label: 'Board-Level Education' },
]

const COMPANY = [
  { href: '/about', label: 'About' },
  { href: '/insights', label: 'Insights' },
  { href: '/contact', label: 'Contact' },
]

export default function Footer() {
  return (
    <footer className="bg-navy text-white border-t border-white/10">
      {/* Newsletter strip */}
      <div className="border-b border-white/10 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h3 className="text-xl font-semibold">AI governance and strategy, delivered monthly.</h3>
            <p className="text-white/60 text-sm mt-1">No hype. No spam. Practical insight for senior leaders.</p>
          </div>
          <form action="/api/newsletter" method="POST" className="flex gap-2 w-full md:w-auto">
            <input
              type="email"
              name="email"
              placeholder="Your work email"
              required
              className="px-4 py-2.5 rounded bg-white/10 border border-white/20 text-white placeholder:text-white/40 text-sm focus:outline-none focus:border-cyan flex-1 md:w-64"
            />
            <button
              type="submit"
              className="px-4 py-2.5 bg-cyan hover:bg-cyan/90 text-navy text-sm font-semibold rounded transition-colors flex items-center gap-1.5 whitespace-nowrap"
            >
              Subscribe <ArrowRight size={14} />
            </button>
          </form>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link href="/" className="inline-block mb-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/logo.png"
                alt="Accordant AI Advisory"
                className="h-10 w-auto"
              />
            </Link>
            <p className="text-white/60 text-sm leading-relaxed max-w-xs">
              AI strategy, governance and adoption for UK organisations that need confidence before speed.
            </p>
            <div className="flex gap-3 mt-5">
              <a
                href="https://linkedin.com/company/accordant-ai-advisory"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded border border-white/20 flex items-center justify-center text-white/60 hover:text-white hover:border-white/40 transition-colors"
                aria-label="LinkedIn"
              >
                <LinkedInIcon />
              </a>
              <a
                href="mailto:hello@accordantai.co.uk"
                className="w-9 h-9 rounded border border-white/20 flex items-center justify-center text-white/60 hover:text-white hover:border-white/40 transition-colors"
                aria-label="Email"
              >
                <Mail size={16} />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-xs font-semibold tracking-widest uppercase text-white/50 mb-4">Services</h4>
            <ul className="space-y-2.5">
              {SERVICES.map(s => (
                <li key={s.href}>
                  <Link href={s.href} className="text-sm text-white/60 hover:text-white transition-colors">
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-xs font-semibold tracking-widest uppercase text-white/50 mb-4">Company</h4>
            <ul className="space-y-2.5">
              {COMPANY.map(c => (
                <li key={c.href}>
                  <Link href={c.href} className="text-sm text-white/60 hover:text-white transition-colors">
                    {c.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-6 pt-6 border-t border-white/10">
              <p className="text-white/50 text-xs">hello@accordantai.co.uk</p>
              <p className="text-white/50 text-xs mt-1">United Kingdom</p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-white/40 text-xs">
            &copy; {new Date().getFullYear()} Accordant AI Advisory Ltd. All rights reserved.
          </p>
          <div className="flex gap-4">
            <Link href="/privacy" className="text-white/40 hover:text-white/70 text-xs transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="text-white/40 hover:text-white/70 text-xs transition-colors">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
