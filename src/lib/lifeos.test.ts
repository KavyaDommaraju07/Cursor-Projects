import { describe, expect, it } from 'vitest'
import { resolveDailyMetrics } from './health'
import { categorizeTransaction } from './finance'
import { buildAiCurriculum, progressFor } from './curriculum'
import { demoDailyEdition } from './newsGenerate'
import { uniqueOutlets, validateDailyEdition } from './newsValidate'
import { wordCount } from './dates'

describe('health conflict rule', () => {
  it('keeps the highest steps when two sources disagree', () => {
    const resolved = resolveDailyMetrics([
      { date: '2026-08-16', metric: 'steps', source: 'Gabit', value: 7200, unit: 'steps' },
      { date: '2026-08-16', metric: 'steps', source: 'HealthifyMe', value: 8100, unit: 'steps' },
      { date: '2026-08-16', metric: 'sleep_hours', source: 'Gabit', value: 7, unit: 'h' },
    ])
    const steps = resolved.find((r) => r.metric === 'steps')
    expect(steps?.value).toBe(8100)
    expect(steps?.source).toBe('HealthifyMe')
    expect(resolved).toHaveLength(2)
  })
})

describe('finance taxonomy', () => {
  it('maps known merchants', () => {
    expect(categorizeTransaction('Swiggy - dinner')).toBe('dining')
    expect(categorizeTransaction('Groww SIP')).toBe('investments')
    expect(categorizeTransaction('Freelance invoice payout')).toBe('income')
    expect(categorizeTransaction('Mystery kiosk')).toBe('misc')
  })
})

describe('AI Build seed', () => {
  it('is 147 days across 4 phases starting 4 Aug 2026', () => {
    const rows = buildAiCurriculum(0)
    expect(rows).toHaveLength(147)
    expect(rows[0]?.date).toBe('2026-08-04')
    expect(rows[146]?.date).toBe('2026-12-28')
    expect(progressFor(rows, (r) => r.phase === 1).total).toBe(28)
    expect(progressFor(rows, (r) => r.phase === 4).total).toBe(49)
  })
})

describe('daily news edition', () => {
  it('passes the section/outlet/length validator', () => {
    const ed = demoDailyEdition('2026-08-16', 1)
    const { ok, issues } = validateDailyEdition(ed)
    expect(issues).toEqual([])
    expect(ok).toBe(true)
    for (const section of ed.sections) {
      expect(section.articles.length).toBeGreaterThanOrEqual(3)
      for (const article of section.articles) {
        expect(uniqueOutlets(article).length).toBeGreaterThanOrEqual(4)
        const wc = wordCount(article.body)
        expect(wc).toBeGreaterThanOrEqual(280)
        expect(wc).toBeLessThanOrEqual(400)
      }
    }
  })
})
