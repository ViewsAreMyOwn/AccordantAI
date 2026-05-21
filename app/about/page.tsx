import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Target, Scale, Users2, Lightbulb } from 'lucide-react'

export const metadata: Metadata = {
  title: 'About',
  description:
    'Accordant AI Advisory is an independent UK AI consultancy helping boards and leadership teams procure, govern and adopt AI with confidence. Senior engagement, no vendor bias.',
  alternates: { canonical: '/about' },
}

const VALUES = [
  {
    icon: Target,
    title: 'Commercial first',
    desc: 'AI is a means to a business outcome. Every piece of advice we give is anchored to commercial value — cost reduction, revenue growth, risk mitigation or competitive advantage.',
  },
  {
    icon: Scale,
    title: 'Genuinely independent',
    desc: 'We have no reseller arrangements, platform commissions or preferred partnerships. Our only incentive is to give you the right advice.',
  },
  {
    icon: Users2,
    title: 'Senior throughout',
    desc: 'The advisors who scope your engagement are the people who deliver it. No bait-and-switch with junior consultants once the contract is signed.',
  },
  {
    icon: Lightbulb,
    title: 'Plain English',
    desc: 'We communicate in business language, not AI jargon. Boards get commercial analysis; operations teams get practical guidance.',
  },
]

const APPROACH_STEPS = [
  {
    step: '01',
    title: 'Listen before we advise',
    desc: 'Every engagement begins with a structured discovery conversation. We need to understand your industry, commercial context, current AI position, risk appetite and organisational capability before we can give you useful advice.',
  },
  {
    step: '02',
    title: 'Honest assessment',
    desc: 'We will tell you what your AI ambition requires to succeed — including the things you may not want to hear about your data quality, governance gaps or skills position. Flattery is not advisory.',
  },
  {
    step: '03',
    title: 'Practical recommendations',
    desc: 'Our outputs are designed for execution, not filing. Every recommendation includes owners, timelines, success criteria and an honest assessment of the effort required.',
  },
  {
    step: '04',
    title: 'Accountability for outcomes',
    desc: 'We measure our work against the outcomes we commit to — not hours billed or slides delivered. If something is not working, we say so and adjust.',
  },
]

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-navy py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl lg:text-5xl font-bold text-white leading-tight mb-6">
              Senior, independent and commercially grounded
            </h1>
            <p className="text-white/70 text-lg leading-relaxed">
              Accordant AI Advisory was founded to close the gap between AI ambition and governed execution in UK organisations — at a price point and engagement model that works for SMB, mid-market and enterprise alike.
            </p>
          </div>
        </div>
      </section>

      {/* The gap we fill */}
      <section className="bg-white py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <h2 className="text-3xl font-bold text-navy mb-6">Why Accordant exists</h2>
              <div className="space-y-4 text-slate-brand leading-relaxed">
                <p>
                  The UK AI consultancy market is fragmented between extremes. The large firms — McKinsey, BCG, PwC and the systems integrators — deliver expensive strategy work that rarely reaches implementation. The technology vendors sell their own platforms as the answer to every question. The automation agencies deploy tools without governance.
                </p>
                <p>
                  At the same time, UK businesses are moving fast. 54% are now actively using AI. Microsoft Copilot is being deployed before data governance is in place. Boards are making multimillion-pound AI procurement decisions based on vendor briefings rather than independent analysis.
                </p>
                <p>
                  Accordant AI Advisory sits in the space between the boardroom and the delivery team — helping leaders make confident, commercially grounded AI decisions, then ensuring their organisations can execute responsibly.
                </p>
              </div>
            </div>
            <div className="space-y-4">
              {[
                {
                  label: 'What we are not',
                  items: [
                    'A technology vendor or platform reseller',
                    'A generic transformation consultancy that added "AI" to its capabilities',
                    'An automation agency that deploys first and governs later',
                    'A training company selling AI literacy courses',
                  ],
                  dark: false,
                },
                {
                  label: 'What we are',
                  items: [
                    'An independent AI advisory with no vendor allegiances',
                    'Senior practitioners with board-level communication skills',
                    'Specialists in governance that enables rather than blocks adoption',
                    'Pragmatic advisors who measure success in business outcomes',
                  ],
                  dark: true,
                },
              ].map(col => (
                <div
                  key={col.label}
                  className={`p-6 rounded-lg ${col.dark ? 'bg-navy' : 'bg-mist border border-cloud'}`}
                >
                  <p
                    className={`text-xs font-semibold tracking-widest uppercase mb-4 ${col.dark ? 'text-cyan' : 'text-slate-brand/60'}`}
                  >
                    {col.label}
                  </p>
                  <ul className="space-y-2.5">
                    {col.items.map(item => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className={`mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0 ${col.dark ? 'bg-cyan' : 'bg-slate-brand/40'}`} />
                        <span className={`text-sm ${col.dark ? 'text-white/80' : 'text-slate-brand'}`}>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Our approach */}
      <section className="bg-mist py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <h2 className="text-3xl font-bold text-navy mb-4">Our approach</h2>
            <p className="text-slate-brand leading-relaxed">
              Advisory work is only valuable if it is honest, practical and executed by people with the experience to back their recommendations. Our approach reflects that belief at every stage.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {APPROACH_STEPS.map(s => (
              <div key={s.step} className="bg-white p-7 rounded-lg border border-cloud">
                <span className="text-4xl font-bold text-cyan/20 block mb-3">{s.step}</span>
                <h3 className="text-navy font-semibold text-lg mb-3">{s.title}</h3>
                <p className="text-slate-brand text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-oxford py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <h2 className="text-3xl font-bold text-white">Principles that shape every engagement</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUES.map(v => (
              <div key={v.title} className="p-6 bg-white/5 rounded-lg border border-white/10">
                <div className="w-10 h-10 rounded-lg bg-cyan/10 flex items-center justify-center mb-4">
                  <v.icon size={18} className="text-cyan" />
                </div>
                <h3 className="text-white font-semibold mb-2">{v.title}</h3>
                <p className="text-white/60 text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* The regulatory context */}
      <section className="bg-white py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-navy mb-6">
              Governing AI in the UK today
            </h2>
            <p className="text-slate-brand leading-relaxed mb-4">
              The UK currently regulates AI through existing frameworks — primarily UK GDPR, sector-specific regulators and ICO guidance — rather than AI-specific legislation. The ICO has published detailed guidance on AI and data protection, with further consultation underway on automated decision-making.
            </p>
            <p className="text-slate-brand leading-relaxed mb-4">
              While the UK government has committed to a "pro-innovation" regulatory approach, organisations still face meaningful compliance obligations: data protection impact assessments for high-risk AI use, obligations around automated decision-making that affects individuals, and sector-specific requirements in financial services, healthcare and the public sector.
            </p>
            <p className="text-slate-brand leading-relaxed">
              We help organisations navigate this landscape practically — building governance that satisfies current obligations while remaining flexible as the regulatory environment evolves.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-navy py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to talk?</h2>
          <p className="text-white/60 max-w-md mx-auto mb-8">
            A 30-minute discovery call costs nothing. We will listen and tell you honestly whether we can help.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-7 py-3.5 bg-cyan hover:bg-cyan/90 text-navy font-semibold rounded transition-colors"
          >
            Get in touch <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </>
  )
}
