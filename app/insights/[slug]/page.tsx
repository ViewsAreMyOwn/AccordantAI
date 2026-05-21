import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getAllInsights, getInsight } from '@/lib/insights'
import { MDXRemote } from 'next-mdx-remote/rsc'
import { ArrowLeft, ArrowRight, Clock, CalendarDays } from 'lucide-react'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return getAllInsights().map(post => ({ slug: post.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = getInsight(slug)
  if (!post) return {}
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/insights/${slug}` },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: 'article',
      publishedTime: post.date,
      authors: [post.author],
    },
  }
}

export default async function InsightPage({ params }: Props) {
  const { slug } = await params
  const post = getInsight(slug)
  if (!post) notFound()

  const all = getAllInsights()
  const idx = all.findIndex(p => p.slug === slug)
  const prev = all[idx + 1] ?? null
  const next = all[idx - 1] ?? null

  return (
    <>
      {/* Header */}
      <section className="bg-navy py-12 lg:py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/insights"
            className="inline-flex items-center gap-2 text-white/50 hover:text-white text-sm mb-8 transition-colors"
          >
            <ArrowLeft size={14} />
            All insights
          </Link>
          <span className="inline-block text-xs font-semibold text-cyan tracking-widest uppercase mb-4">
            {post.category}
          </span>
          <h1 className="text-3xl lg:text-4xl font-bold text-white leading-tight mb-5">
            {post.title}
          </h1>
          <p className="text-white/60 text-lg leading-relaxed mb-6">{post.excerpt}</p>
          <div className="flex flex-wrap items-center gap-4 text-sm text-white/50 border-t border-white/10 pt-5">
            <span className="flex items-center gap-1.5">
              <CalendarDays size={14} />
              {new Date(post.date).toLocaleDateString('en-GB', {
                day: 'numeric',
                month: 'long',
                year: 'numeric',
              })}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock size={14} />
              {post.readingTime} min read
            </span>
            <span>{post.author}</span>
          </div>
        </div>
      </section>

      {/* Body */}
      <section className="bg-white py-12 lg:py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <article className="prose prose-lg max-w-none prose-headings:font-bold prose-headings:text-navy prose-p:text-slate-brand prose-p:leading-relaxed prose-li:text-slate-brand prose-strong:text-navy">
            <MDXRemote source={post.content} />
          </article>
        </div>
      </section>

      {/* Prev / Next */}
      {(prev || next) && (
        <section className="bg-mist border-t border-cloud py-10">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row gap-4 justify-between">
            {prev ? (
              <Link
                href={`/insights/${prev.slug}`}
                className="group flex-1 p-5 bg-white rounded-lg border border-cloud hover:border-cyan/40 transition-all"
              >
                <p className="text-xs text-slate-brand/50 mb-1 flex items-center gap-1">
                  <ArrowLeft size={12} /> Previous
                </p>
                <p className="text-navy font-semibold text-sm group-hover:text-signal transition-colors leading-snug">
                  {prev.title}
                </p>
              </Link>
            ) : (
              <div className="flex-1" />
            )}
            {next && (
              <Link
                href={`/insights/${next.slug}`}
                className="group flex-1 p-5 bg-white rounded-lg border border-cloud hover:border-cyan/40 transition-all text-right"
              >
                <p className="text-xs text-slate-brand/50 mb-1 flex items-center justify-end gap-1">
                  Next <ArrowRight size={12} />
                </p>
                <p className="text-navy font-semibold text-sm group-hover:text-signal transition-colors leading-snug">
                  {next.title}
                </p>
              </Link>
            )}
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="bg-oxford py-14">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-2xl font-bold text-white mb-3">
            Does this resonate with your situation?
          </h3>
          <p className="text-white/60 mb-6 text-sm">
            We work with UK boards and leadership teams on exactly these challenges. A 30-minute call costs nothing.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 bg-cyan hover:bg-cyan/90 text-navy font-semibold rounded transition-colors text-sm"
          >
            Talk to us <ArrowRight size={14} />
          </Link>
        </div>
      </section>
    </>
  )
}
