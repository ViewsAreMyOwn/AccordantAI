import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, ShieldCheck, BarChart3, Users, Cpu, FileSearch, BookOpen } from 'lucide-react';
import { getAllInsights } from '@/lib/insights';
import ParticleNetwork from '@/components/ParticleNetwork';

const HERO_IMAGE =
  'https://images.unsplash.com/photo-1768121496378-0644c37e7fc7?auto=format&fit=crop&w=2400&q=80';

export const metadata: Metadata = {
  title: 'Accordant AI Advisory — AI Strategy, Governance & Adoption for UK Organisations',
  description:
    'Independent AI advisory for UK boards and leadership teams. We help organisations procure, govern and adopt AI tools with confidence, measurable ROI and controlled risk.',
  alternates: { canonical: '/' },
};

const STATS = [
  {
    value: '54%',
    label: 'of UK businesses now actively use AI',
    source: 'British Chambers of Commerce, 2025',
  },
  {
    value: '83%',
    label: 'of AI pilots fail to scale beyond proof of concept',
    source: 'Industry research, 2025',
  },
  {
    value: '£23.9bn',
    label: 'UK AI sector revenue in 2024 — growing 68% year-on-year',
    source: 'Capital Economics, 2024',
  },
  {
    value: '50%',
    label: 'of IT leaders lack confidence managing Copilot security risks',
    source: 'Microsoft partner research, 2025',
  },
];

const SERVICES = [
  {
    id: 'ai-strategy',
    icon: BarChart3,
    title: 'AI Strategy & Roadmap',
    desc: 'A board-ready AI strategy aligned to your commercial objectives, risk appetite and organisational capability — not a generic technology plan.',
  },
  {
    id: 'governance',
    icon: ShieldCheck,
    title: 'Governance & Risk Management',
    desc: 'Acceptable-use policies, AI risk registers, GDPR-aligned data governance and model approval frameworks that enable adoption rather than block it.',
  },
  {
    id: 'copilot',
    icon: Cpu,
    title: 'Microsoft Copilot Readiness',
    desc: 'End-to-end readiness assessment covering SharePoint hygiene, data permissions, security posture, change management and measurable adoption planning.',
  },
  {
    id: 'procurement',
    icon: FileSearch,
    title: 'AI Procurement Advisory',
    desc: 'Vendor-neutral guidance on AI tool selection, RFP evaluation, contract due diligence and commercial negotiation — so you buy the right solution, not the best pitch.',
  },
  {
    id: 'adoption',
    icon: Users,
    title: 'Adoption & Change Management',
    desc: 'Structured programmes that move your people from pilot reluctance to genuine productivity — including prompt strategy, workflow integration and ROI measurement.',
  },
  {
    id: 'board',
    icon: BookOpen,
    title: 'Board-Level Education',
    desc: 'Bespoke briefings and workshops for boards and senior leadership teams covering AI fundamentals, competitive risk, regulatory obligations and governance responsibilities.',
  },
];

const DIFFERENTIATORS = [
  {
    title: 'Genuinely independent',
    desc: 'We have no preferred vendors, no reseller agreements and no implementation revenue to protect. Our advice is shaped entirely by what is right for your organisation.',
  },
  {
    title: 'Board-ready, not just tech-ready',
    desc: 'We translate AI complexity into commercial decisions. Boards and CFOs get clear trade-offs, risk assessments and ROI models — not technical architecture diagrams.',
  },
  {
    title: 'Governance that enables, not blocks',
    desc: 'Our frameworks are built to accelerate responsible adoption. We help organisations move faster with confidence, not slower because they are afraid of risk.',
  },
  {
    title: 'Senior engagement throughout',
    desc: 'You deal directly with experienced advisors — not junior consultants. The partner who scopes your engagement is the person who delivers it.',
  },
];

const STRUCTURED_DATA = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: 'Accordant AI Advisory',
  url: 'https://accordantai.co.uk',
  description:
    'Independent AI advisory for UK organisations. Board-level strategy, governance, Microsoft Copilot readiness and adoption.',
  areaServed: 'GB',
  serviceType: [
    'AI Strategy Consulting',
    'AI Governance',
    'Microsoft Copilot Readiness',
    'AI Procurement Advisory',
  ],
  address: { '@type': 'PostalAddress', addressCountry: 'GB' },
};

export default function HomePage() {
  const insights = getAllInsights().slice(0, 3);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(STRUCTURED_DATA) }}
      />

      {/* ── Hero ─────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-navy" style={{ minHeight: '600px' }}>
        {/* Background photo — plain img to avoid Next.js optimisation proxy delay */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={HERO_IMAGE}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover object-center"
          loading="eager"
        />
        {/* Dark gradient overlay — heavier on the left where text sits */}
        <div className="absolute inset-0 bg-linear-to-r from-navy/95 via-navy/80 to-navy/40" />
        <ParticleNetwork className="absolute inset-0 w-full h-full" />

        {/* Content */}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-24 lg:pt-28 lg:pb-32">
          <div className="max-w-3xl">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.1] tracking-tight mb-6">
              AI strategy and governance for organisations that need{' '}
              <span className="text-cyan">confidence before speed</span>
            </h1>
            <p className="text-lg text-white/75 leading-relaxed max-w-2xl mb-10">
              Accordant AI Advisory helps UK boards, leadership teams and operations directors
              procure, govern and adopt AI tools with measurable outcomes and controlled risk —
              without the Big Four price tag or the startup hype.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-cyan hover:bg-cyan/90 text-navy font-semibold rounded transition-colors text-sm"
              >
                Talk to us <ArrowRight size={16} />
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 border border-white/30 hover:border-white/60 text-white font-medium rounded transition-colors text-sm"
              >
                View our services
              </Link>
            </div>
          </div>
        </div>

        {/* Photo credit */}
        <p className="absolute bottom-3 right-4 text-white/25 text-[10px]">
          Photo: Jan Macháček / Unsplash
        </p>
      </section>

      {/* ── Stats bar ────────────────────────────────────────────── */}
      <section className="bg-oxford border-y border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {STATS.map(stat => (
              <div key={stat.value} className="text-center lg:text-left">
                <p className="text-3xl lg:text-4xl font-bold text-cyan mb-1">{stat.value}</p>
                <p className="text-white/80 text-sm leading-snug mb-1">{stat.label}</p>
                <p className="text-white/40 text-xs">{stat.source}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Services overview ────────────────────────────────────── */}
      <section className="bg-white py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-navy mb-4">
              Six disciplines, one joined-up advisory
            </h2>
            <p className="text-slate-brand leading-relaxed">
              Most organisations need more than one type of help. We deliver AI strategy,
              governance, procurement, Copilot readiness, change management and board education as a
              coordinated service — not a set of disconnected projects.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map(s => (
              <Link
                key={s.id}
                href={`/services#${s.id}`}
                className="group block p-6 bg-mist hover:bg-cloud rounded-lg border border-transparent hover:border-cyan/30 transition-all"
              >
                <div className="w-10 h-10 rounded-lg bg-navy flex items-center justify-center mb-4 group-hover:bg-oxford transition-colors">
                  <s.icon size={18} className="text-cyan" />
                </div>
                <h3 className="font-semibold text-navy mb-2">{s.title}</h3>
                <p className="text-slate-brand text-sm leading-relaxed">{s.desc}</p>
                <span className="inline-flex items-center gap-1 text-signal text-sm mt-4 font-medium group-hover:gap-2 transition-all">
                  Learn more <ArrowRight size={14} />
                </span>
              </Link>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 px-6 py-3 border border-navy text-navy hover:bg-navy hover:text-white font-medium rounded transition-colors text-sm"
            >
              View all services <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── Why Accordant ────────────────────────────────────────── */}
      <section className="bg-navy py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-white mb-5 leading-tight">
                Between the boardroom and the delivery team
              </h2>
              <p className="text-white/70 leading-relaxed mb-6">
                The UK AI consultancy market is crowded. Large firms charge six figures for strategy
                decks that never reach implementation. Technology vendors sell solutions before
                understanding the problem. Automation agencies deliver tools without governance.
              </p>
              <p className="text-white/70 leading-relaxed">
                Accordant AI Advisory occupies the gap: senior, independent and commercially
                grounded — helping leaders make confident decisions, then ensuring their
                organisations can execute safely.
              </p>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 mt-8 text-cyan font-medium text-sm hover:gap-3 transition-all"
              >
                About our approach <ArrowRight size={14} />
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {DIFFERENTIATORS.map(d => (
                <div key={d.title} className="p-5 bg-white/5 rounded-lg border border-white/10">
                  <h3 className="text-white font-semibold mb-2 text-sm">{d.title}</h3>
                  <p className="text-white/60 text-sm leading-relaxed">{d.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Insights preview ─────────────────────────────────────── */}
      {insights.length > 0 && (
        <section className="bg-mist py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-end justify-between mb-10">
              <div>
                <h2 className="text-3xl font-bold text-navy">
                  Thinking on AI governance and adoption
                </h2>
              </div>
              <Link
                href="/insights"
                className="hidden sm:inline-flex items-center gap-2 text-signal font-medium text-sm hover:gap-3 transition-all"
              >
                All insights <ArrowRight size={14} />
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {insights.map(post => (
                <Link
                  key={post.slug}
                  href={`/insights/${post.slug}`}
                  className="group block bg-white rounded-lg border border-cloud hover:border-cyan/40 hover:shadow-sm transition-all overflow-hidden"
                >
                  <div className="p-6">
                    <span className="inline-block text-xs font-semibold text-cyan tracking-widest uppercase mb-3">
                      {post.category}
                    </span>
                    <h3 className="font-semibold text-navy leading-snug mb-3 group-hover:text-signal transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-slate-brand text-sm leading-relaxed mb-4 line-clamp-3">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center justify-between text-xs text-slate-brand/60 mt-auto">
                      <span>
                        {new Date(post.date).toLocaleDateString('en-GB', {
                          day: 'numeric',
                          month: 'long',
                          year: 'numeric',
                        })}
                      </span>
                      <span>{post.readingTime} min read</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
            <div className="mt-8 sm:hidden text-center">
              <Link href="/insights" className="text-signal font-medium text-sm">
                View all insights <ArrowRight size={14} className="inline" />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* ── CTA ──────────────────────────────────────────────────── */}
      <section className="bg-oxford py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4 max-w-2xl mx-auto leading-tight">
            Ready to align your AI ambition with your risk appetite?
          </h2>
          <p className="text-white/60 max-w-xl mx-auto mb-8 leading-relaxed">
            A 30-minute discovery call costs nothing. We will listen to your situation, share our
            assessment and tell you honestly whether we can help.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-cyan hover:bg-cyan/90 text-navy font-semibold rounded transition-colors"
            >
              Book a discovery call <ArrowRight size={16} />
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 border border-white/30 hover:border-white/60 text-white font-medium rounded transition-colors"
            >
              View our services
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
