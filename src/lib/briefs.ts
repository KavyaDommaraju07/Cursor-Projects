import type { ActionItem, Brief, LifeOSState } from '../types'
import { todayISO, uid } from './dates'
import { flagPatterns } from './health'

export function buildMorningBrief(state: LifeOSState, date = todayISO()): Brief {
  const calendar = state.calendar.filter((c) => c.start.startsWith(date) && c.confirmed)
  const urgent = [
    ...state.emails.filter((e) => e.urgent).map((e) => ({ moduleId: e.moduleIds[0], text: `${e.from}: ${e.subject}` })),
    ...state.tasks.filter((t) => t.urgent && t.status !== 'done').map((t) => ({ moduleId: t.moduleId, text: t.title })),
  ]
  const topActions = state.actionItems.filter((a) => a.status === 'active' && (!a.due || a.due <= date))
  const flags = [
    ...state.anomalies.map((a) => a.text),
    ...flagPatterns(state.healthMetrics),
    ...upcomingPeople(state, date),
  ]
  const pointer = reviewPointer(state, date)
  if (pointer) flags.unshift(pointer)

  return {
    id: uid('brief'),
    kind: 'morning',
    date,
    generatedAt: new Date().toISOString(),
    calendar,
    urgent,
    topActions,
    flags: [...new Set(flags)],
  }
}

export function buildNightlyBrief(state: LifeOSState, date = todayISO(), closingThought?: string): Brief {
  const morning = [...state.briefs].reverse().find((b) => b.kind === 'morning' && b.date === date)
  const doneToday: ActionItem[] = state.actionItems.filter((a) => a.completedAt?.startsWith(date))
  const doneTasks = state.tasks.filter((t) => t.completedAt?.startsWith(date))
  const planned = morning?.topActions.map((a) => a.id) ?? []
  const achieved = [
    ...doneToday.map((a) => a.title),
    ...doneTasks.map((t) => t.title),
  ]
  const missed = (morning?.topActions ?? []).filter((a) => a.status !== 'done' && planned.includes(a.id))
  const aiSummary = `Closed ${achieved.length} items. ${missed.length ? `Still open from the morning list: ${missed.map((m) => m.title).join('; ')}.` : 'Morning list is clear.'} Health flags: ${flagPatterns(state.healthMetrics)[0] ?? 'none loud'}.`

  return {
    id: uid('brief'),
    kind: 'nightly',
    date,
    generatedAt: new Date().toISOString(),
    calendar: state.calendar.filter((c) => c.start.startsWith(date)),
    urgent: [],
    topActions: doneToday,
    flags: [],
    achieved,
    aiSummary,
    closingThought,
  }
}

function upcomingPeople(state: LifeOSState, date: string): string[] {
  const soon = state.people.flatMap((p) => {
    const hits: string[] = []
    if (p.birthday && p.birthday.slice(5) === date.slice(5)) {
      hits.push(`Reminder only: ${p.name}'s birthday is today. Nothing will be sent.`)
    }
    for (const s of p.specialDays) {
      if (s.date.slice(5) === date.slice(5)) {
        hits.push(`Reminder only: ${p.name} — ${s.label}. Nothing will be sent.`)
      }
    }
    return hits
  })
  return soon
}

function reviewPointer(state: LifeOSState, date: string): string | null {
  if (date.endsWith('-01')) {
    const prev = state.reviews.find((r) => r.cadence === 'monthly')
    if (prev) return `First brief of the month — last monthly review (${prev.periodStart} to ${prev.periodEnd}) is in Reviews.`
  }
  return null
}
