import type { HealthMetricRow } from '../types'

/** When multiple sources record the same metric on the same day, keep the highest value. */
export function resolveDailyMetrics(rows: HealthMetricRow[]): HealthMetricRow[] {
  const best = new Map<string, HealthMetricRow>()
  for (const row of rows) {
    const key = `${row.date}|${row.metric}`
    const existing = best.get(key)
    if (!existing || row.value > existing.value) best.set(key, row)
  }
  return [...best.values()].sort((a, b) => a.date.localeCompare(b.date) || a.metric.localeCompare(b.metric))
}

export function seriesFor(rows: HealthMetricRow[], metric: string): { date: string; value: number }[] {
  return resolveDailyMetrics(rows)
    .filter((r) => r.metric === metric)
    .map((r) => ({ date: r.date, value: r.value }))
}

export function mean(values: number[]): number {
  if (!values.length) return 0
  return values.reduce((a, b) => a + b, 0) / values.length
}

export function flagPatterns(rows: HealthMetricRow[]): string[] {
  const flags: string[] = []
  const sleep = seriesFor(rows, 'sleep_hours').slice(-7)
  const steps = seriesFor(rows, 'steps').slice(-7)
  const hr = seriesFor(rows, 'resting_hr').slice(-7)

  if (sleep.length >= 3 && mean(sleep.map((s) => s.value)) < 6.5) {
    flags.push(
      `Sleep is running light: ${mean(sleep.map((s) => s.value)).toFixed(1)}h average across the last ${sleep.length} nights.`,
    )
  }
  if (steps.length >= 3 && mean(steps.map((s) => s.value)) < 6000) {
    flags.push(
      `Step volume dipped to ${Math.round(mean(steps.map((s) => s.value)))} / day over the last ${steps.length} days.`,
    )
  }
  if (hr.length >= 4) {
    const recent = mean(hr.slice(-3).map((s) => s.value))
    const prior = mean(hr.slice(0, -3).map((s) => s.value))
    if (prior && recent - prior >= 4) {
      flags.push(`Resting heart rate is up ~${Math.round(recent - prior)} bpm versus earlier this week.`)
    }
  }
  return flags
}

export function correlateSleepSteps(rows: HealthMetricRow[]): string | null {
  const sleep = seriesFor(rows, 'sleep_hours')
  const steps = seriesFor(rows, 'steps')
  const byDate = new Map(steps.map((s) => [s.date, s.value]))
  const pairs: { s: number; t: number }[] = []
  for (const night of sleep) {
    const next = byDate.get(night.date)
    if (next != null) pairs.push({ s: night.value, t: next })
  }
  if (pairs.length < 5) return null
  const restDays = pairs.filter((p) => p.s >= 7).map((p) => p.t)
  const shortDays = pairs.filter((p) => p.s < 6.5).map((p) => p.t)
  if (!restDays.length || !shortDays.length) return null
  const delta = mean(restDays) - mean(shortDays)
  if (Math.abs(delta) < 400) return null
  return delta > 0
    ? `On nights with 7h+ sleep, next-day steps run about ${Math.round(delta)} higher than after short nights.`
    : `Short nights are pairing with higher step days (~${Math.round(-delta)} more) — check whether late movement is cutting sleep.`
}
