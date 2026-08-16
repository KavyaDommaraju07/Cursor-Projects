import type { DailyNewsEdition, NewsArticle } from '../types'
import { normalizeOutlet } from './newsSources'
import { wordCount } from './dates'

const POLICY_BLOCK = /\b(protest|rally|opposition|election|political drama|is failing)\b/i

export function uniqueOutlets(article: NewsArticle): string[] {
  const set = new Set(article.sources.map((s) => normalizeOutlet(s.outlet)))
  return [...set]
}

export function articleIssues(article: NewsArticle, sectionId?: string): string[] {
  const issues: string[] = []
  const outlets = uniqueOutlets(article)
  if (outlets.length < 4) issues.push(`only ${outlets.length} unique outlets`)
  if (article.sources.length > 9) issues.push('more than 9 citations')
  const wc = wordCount(article.body)
  if (wc < 280 || wc > 400) issues.push(`body is ${wc} words (need 280–400)`)
  if (sectionId === 'policy' && POLICY_BLOCK.test(article.body)) {
    issues.push('policy section contains blocked political language')
  }
  return issues
}

export function sectionIssues(edition: DailyNewsEdition, sectionId: string): string[] {
  const section = edition.sections.find((s) => s.id === sectionId)
  if (!section) return [`missing section ${sectionId}`]
  const issues: string[] = []
  if (section.articles.length < 3) issues.push(`${sectionId} has ${section.articles.length} articles`)
  section.articles.forEach((a, i) => {
    articleIssues(a, sectionId).forEach((iss) => issues.push(`${sectionId} article ${i + 1}: ${iss}`))
  })
  return issues
}

export function validateDailyEdition(edition: DailyNewsEdition): { ok: boolean; issues: string[] } {
  const ids = ['markets', 'vc', 'ai', 'policy']
  const issues = ids.flatMap((id) => sectionIssues(edition, id))
  return { ok: issues.length === 0, issues }
}

export function pickBestEffort<T>(candidates: T[], score: (t: T) => number): T {
  return candidates.reduce((a, b) => (score(b) < score(a) ? b : a))
}
