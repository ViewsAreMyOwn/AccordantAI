import type { Metadata } from 'next'
import Link from 'next/link'
import { getAllInsights } from '@/lib/insights'
import { ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Insights',
  description:
    'AI governance, strategy and adoption thinking from Accordant AI Advisory. Practical perspectives for UK boards and leadership teams.',
  alternates: { canonical: '/insights' },
}

const CATEGORY_COLOURS: Record<string, string> = {
  'AI Strategy': 'text-signal bg-signal/10',
  'Governance': 'text-cyan bg-cyan/10',
  'Microsoft Copilot': 'text-gold bg-gold/10',
  'Regulation': 'text-oxford bg-oxford/10',
  'Adoption': 'text-signal bg-signal/10',
}

export default function InsightsPage() {
  const insights = getAllInsights()

  return (
    <>
      {/* Header */}
      <section className="bg-navy py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4 max-w-2xl leading-tight">
            AI governance and adoption thinking
          </h1>
          <p className="text-white/60 max-w-xl">
            Practical perspectives for UK boards, leadership teams and the people responsible for making AI work in their organisations.
          </p>
        </div>
      </section>

      {/* Posts grid */}
      <section className="bg-mist py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {insights.length === 0 ? (
            <p className="text-slate-brand text-center py-16">Insights coming soon.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {insights.map((post, i) => (
                <Link
                  key={post.slug}
                  href={`/insights/${post.slug}`}
                  className={`group block bg-white rounded-xl border border-cloud hover:border-cyan/40 hover:shadow-sm transition-all overflow-hidden ${
                    i === 0 ? 'md:col-span-2 lg:col-span-1' : ''
                  }`}
                >
                  <div className="p-7 flex flex-col h-full">
                    <div className="flex items-center justify-between mb-4">
                      <span
                        className={`inline-block text-xs font-semibold tracking-widest uppercase px-2.5 py-1 rounded ${
                          CATEGORY_COLOURS[post.category] ?? 'text-cyan bg-cyan/10'
                        }`}
                      >
                        {post.category}
                      </span>
                      <span className="text-xs text-slate-brand/50">{post.readingTime} min read</span>
                    </div>
                    <h2 className="font-bold text-navy leading-snug mb-3 group-hover:text-signal transition-colors text-lg">
                      {post.title}
                    </h2>
                    <p className="text-slate-brand text-sm leading-relaxed flex-1 line-clamp-3 mb-5">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center justify-between border-t border-cloud pt-4">
                      <div>
                        <p className="text-xs text-slate-brand/60">{post.author}</p>
                        <p className="text-xs text-slate-brand/40">
                          {new Date(post.date).toLocaleDateString('en-GB', {
                            day: 'numeric',
                            month: 'long',
                            year: 'numeric',
                          })}
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1 text-signal text-sm font-medium group-hover:gap-2 transition-all">
                        Read <ArrowRight size={14} />
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="bg-oxford py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-xl font-bold text-white">Get these insights in your inbox</h3>
            <p className="text-white/60 text-sm mt-1">Monthly. No spam. Practical AI thinking for UK leaders.</p>
          </div>
          <Link
            href="/contact"
            className="shrink-0 inline-flex items-center gap-2 px-6 py-3 bg-cyan hover:bg-cyan/90 text-navy font-semibold rounded transition-colors text-sm whitespace-nowrap"
          >
            Subscribe via contact form <ArrowRight size={14} />
          </Link>
        </div>
      </section>
    </>
  )
}
