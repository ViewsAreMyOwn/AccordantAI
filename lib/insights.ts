import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'

const INSIGHTS_DIR = path.join(process.cwd(), 'content/insights')

export interface InsightMeta {
  slug: string
  title: string
  excerpt: string
  date: string
  category: string
  readingTime: number
  author: string
}

export interface Insight extends InsightMeta {
  content: string
}

export function getAllInsights(): InsightMeta[] {
  const files = fs.readdirSync(INSIGHTS_DIR).filter(f => f.endsWith('.mdx'))
  return files
    .map(filename => {
      const slug = filename.replace(/\.mdx$/, '')
      const raw = fs.readFileSync(path.join(INSIGHTS_DIR, filename), 'utf-8')
      const { data } = matter(raw)
      return { slug, ...(data as Omit<InsightMeta, 'slug'>) }
    })
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
}

export function getInsight(slug: string): Insight | null {
  const filePath = path.join(INSIGHTS_DIR, `${slug}.mdx`)
  if (!fs.existsSync(filePath)) return null
  const raw = fs.readFileSync(filePath, 'utf-8')
  const { data, content } = matter(raw)
  return { slug, content, ...(data as Omit<InsightMeta, 'slug'>) }
}
