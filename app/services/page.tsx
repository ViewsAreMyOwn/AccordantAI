import type { Metadata } from 'next'
import Link from 'next/link'
import {
  ArrowRight, BarChart3, ShieldCheck, Cpu, FileSearch, Users, BookOpen, CheckCircle2,
} from 'lucide-react'

export const metadata: Metadata = {
  title: 'AI Advisory Services',
  description:
    'AI strategy, governance, Microsoft Copilot readiness, procurement advisory, adoption programmes and board-level education for UK organisations.',
  alternates: { canonical: '/services' },
  openGraph: { title: 'AI Advisory Services | Accordant AI Advisory', url: '/services' },
}

interface Service {
  id: string
  icon: React.ElementType
  label: string
  title: string
  description: string
  deliverables: string[]
  whoFor: string
  accent: string
}

const SERVICES: Service[] = [
  {
    id: 'ai-strategy',
    icon: BarChart3,
    label: 'AI Strategy & Roadmap',
    title: 'From AI ambition to governed execution',
    description:
      'Many organisations have heard the AI pitch from every software vendor, attended the board briefing and approved a vague "AI initiative" — but lack the structured strategy to execute confidently. We work with leadership teams to develop a commercially grounded AI roadmap that aligns to business objectives, quantifies realistic ROI, and accounts for your actual data, talent and governance position.',
    deliverables: [
      'AI maturity assessment across data, governance, skills and tooling',
      'Prioritised use-case mapping with commercial value scoring',
      'Three-year AI investment roadmap with clear phase gates',
      'Board-ready strategy presentation with risk and ROI summary',
      'Vendor-neutral tool and platform recommendations',
      'Success metrics and measurement framework',
    ],
    whoFor:
      'Chief Executives, CFOs, COOs and boards who need a credible AI strategy — not a vendor roadmap dressed up as independent advice.',
    accent: 'bg-signal',
  },
  {
    id: 'governance',
    icon: ShieldCheck,
    label: 'Governance & Risk Management',
    title: 'Governance that enables adoption, not just controls it',
    description:
      'UK organisations face a complex regulatory landscape: GDPR obligations, ICO guidance on AI and data protection, sector-specific requirements and an evolving AI regulatory framework. Poor governance creates legal, reputational and operational risk. But governance designed as a blocker rather than an enabler kills adoption. We build frameworks that protect your organisation and let your people use AI productively.',
    deliverables: [
      'AI acceptable-use policy and employee guidance',
      'AI risk register with scoring methodology',
      'Model and tool approval process',
      'GDPR-aligned data governance review for AI use cases',
      'Prompt security and data leakage risk assessment',
      'Governance committee terms of reference and reporting cadence',
    ],
    whoFor:
      'General Counsel, Data Protection Officers, Chief Risk Officers and HR leaders who need practical governance frameworks — not theoretical risk matrices.',
    accent: 'bg-cyan',
  },
  {
    id: 'copilot',
    icon: Cpu,
    label: 'Microsoft Copilot Readiness',
    title: 'Copilot deployed safely, adopted genuinely',
    description:
      'Microsoft 365 Copilot is the most widely adopted generative AI tool in UK enterprises — yet most organisations are either sitting on unused licences or rushing deployment without adequate preparation. Nearly 50% of IT leaders lack confidence in their ability to manage Copilot security risks. We provide an end-to-end readiness service covering the data foundation, security posture, change management and measurable adoption planning required to make Copilot work.',
    deliverables: [
      'SharePoint hygiene and permissions audit',
      'Sensitive data exposure and access control review',
      'Copilot security baseline assessment (Microsoft Secure Score integration)',
      'Change management and training programme design',
      'Prompt strategy and productivity use-case library',
      '90-day adoption plan with milestone tracking',
      'ROI measurement framework (time saved, quality improvements)',
    ],
    whoFor:
      'IT Directors, Microsoft 365 Administrators, HR and Operations leaders responsible for Copilot rollout in organisations of 50 to 5,000 employees.',
    accent: 'bg-gold',
  },
  {
    id: 'procurement',
    icon: FileSearch,
    label: 'AI Procurement Advisory',
    title: 'Buy the right AI tool, not the best-marketed one',
    description:
      'The AI vendor market is extremely noisy. Every SaaS platform now has an "AI feature," every consultancy has an "AI practice," and every major technology partner has a preferred platform to sell. Organisations making procurement decisions without independent advice are routinely over-paying for under-delivering solutions. We provide vendor-neutral procurement support from requirements scoping to contract signature.',
    deliverables: [
      'Requirements definition and use-case specification',
      'Market mapping and vendor longlist development',
      'RFP and evaluation scorecard design',
      'Vendor presentation facilitation and technical due diligence',
      'Contract and commercial term review (AI-specific clauses)',
      'Implementation partner selection support',
    ],
    whoFor:
      'Procurement Directors, CTOs and COOs evaluating AI platforms, generative AI tools, Microsoft Copilot alternatives or bespoke AI development partners.',
    accent: 'bg-signal',
  },
  {
    id: 'adoption',
    icon: Users,
    label: 'Adoption & Change Management',
    title: 'From tool deployment to genuine productivity',
    description:
      "83% of AI pilots fail to scale — not because the technology doesn't work, but because the organisation isn't ready to use it. Successful AI adoption requires structured change management, skills development, workflow redesign and cultural normalisation. We design and deliver adoption programmes that move organisations from reluctant pilot participants to genuine AI-enabled teams with measurable productivity improvements.",
    deliverables: [
      'Adoption readiness assessment (skills, culture, workflow)',
      'Stakeholder engagement and sponsor enablement',
      'Role-based training programme design and delivery',
      'Prompt library and practical use-case guides',
      'Manager coaching for AI-assisted team leadership',
      'Adoption metrics dashboard and 90-day review process',
    ],
    whoFor:
      'HR Directors, L&D Managers, Operations leaders and COOs responsible for embedding AI tools across workforce teams following technology deployment.',
    accent: 'bg-cyan',
  },
  {
    id: 'board',
    icon: BookOpen,
    label: 'Board-Level Education',
    title: 'The board briefing your non-execs actually need',
    description:
      "AI has become a board-level issue. Non-executive directors and senior leaders are expected to provide oversight, ask the right questions and make informed decisions — but most have received only vendor-led briefings or superficial market overviews. We design bespoke board education programmes that provide the context, commercial perspective and governance awareness needed to fulfil fiduciary responsibilities in an AI-enabled organisation.",
    deliverables: [
      'Bespoke board briefing paper on AI landscape and competitive risk',
      'Half-day or full-day board workshop (in-person or virtual)',
      'AI governance responsibilities framework for directors',
      "Q&A facilitation with organisation's own AI team or vendors",
      'Sector-specific regulatory and compliance briefing',
      'Board AI oversight checklist and monitoring cadence',
    ],
    whoFor:
      'Chairs, Non-Executive Directors, Company Secretaries and governance teams at organisations where the board needs structured AI literacy and oversight capability.',
    accent: 'bg-gold',
  },
]

export default function ServicesPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-navy py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl lg:text-5xl font-bold text-white max-w-3xl leading-tight mb-5">
            Six disciplines, one coordinated advisory
          </h1>
          <p className="text-white/70 max-w-2xl text-lg leading-relaxed">
            AI strategy, governance, Copilot readiness, procurement, adoption and board education — delivered by senior advisors with no vendor allegiances and no implementation revenue to protect.
          </p>
        </div>
      </section>

      {/* Services */}
      <section className="bg-mist py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          {SERVICES.map((service, i) => (
            <div
              key={service.id}
              id={service.id}
              className="bg-white rounded-xl border border-cloud overflow-hidden scroll-mt-20"
            >
              <div className="grid lg:grid-cols-5">
                {/* Left panel */}
                <div className={`lg:col-span-2 p-8 lg:p-10 bg-navy flex flex-col`}>
                  <div className="flex items-center gap-3 mb-6">
                    <div className={`w-10 h-10 rounded-lg ${service.accent}/20 flex items-center justify-center`}>
                      <service.icon size={18} className="text-cyan" />
                    </div>
                    <span className="text-cyan text-xs font-semibold tracking-widest uppercase">
                      0{i + 1}
                    </span>
                  </div>
                  <h2 className="text-2xl font-bold text-white mb-3">{service.label}</h2>
                  <p className="text-white/70 leading-relaxed text-sm flex-1">{service.title}</p>
                  <div className="mt-8 pt-6 border-t border-white/10">
                    <p className="text-white/40 text-xs font-semibold tracking-widest uppercase mb-2">Suited to</p>
                    <p className="text-white/70 text-sm leading-relaxed">{service.whoFor}</p>
                  </div>
                </div>

                {/* Right panel */}
                <div className="lg:col-span-3 p-8 lg:p-10">
                  <p className="text-slate-brand leading-relaxed mb-8">{service.description}</p>
                  <h3 className="text-navy font-semibold text-sm mb-4 tracking-wide uppercase text-xs">
                    What you receive
                  </h3>
                  <ul className="space-y-3">
                    {service.deliverables.map(d => (
                      <li key={d} className="flex items-start gap-3">
                        <CheckCircle2 size={16} className="text-cyan mt-0.5 flex-shrink-0" />
                        <span className="text-slate-brand text-sm">{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-oxford py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4 max-w-xl mx-auto">
            Not sure which service fits your situation?
          </h2>
          <p className="text-white/60 max-w-lg mx-auto mb-8">
            Many of our engagements begin with a 30-minute discovery call. We will listen, assess, and tell you honestly where we can add value.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-7 py-3.5 bg-cyan hover:bg-cyan/90 text-navy font-semibold rounded transition-colors"
          >
            Book a discovery call <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </>
  )
}
