import type { LifeOSState, Review } from '../types'
import { spendByCategory } from './finance'
import { uid } from './dates'
import { progressFor } from './curriculum'

export function buildReview(
  state: LifeOSState,
  cadence: Review['cadence'],
  periodStart: string,
  periodEnd: string,
): Review {
  const doneActions = state.actionItems.filter(
    (a) => a.completedAt && a.completedAt >= periodStart && a.completedAt <= periodEnd,
  )
  const learn = progressFor(state.aiBuild)
  const actual = state.budgets[0]
    ? spendByCategory(state.transactions, state.budgets[0].start, state.budgets[0].end)
    : {}
  const financeAudit = (state.budgets[0]?.allocations ?? []).map((a) => ({
    categoryId: a.categoryId,
    planned: a.amount,
    actual: actual[a.categoryId] ?? 0,
    note:
      (actual[a.categoryId] ?? 0) > a.amount
        ? 'Over plan — propose a tighter next-quarter cap for review.'
        : 'Inside plan.',
  }))

  return {
    id: uid('rev'),
    cadence,
    periodStart,
    periodEnd,
    generatedAt: new Date().toISOString(),
    summary: `${cadence} review ${periodStart} → ${periodEnd}. ${doneActions.length} completed actions in-period. AI Build ${learn.pct}%. Suggestions are queued as approvals, never auto-applied.`,
    perModule: [
      {
        moduleId: 'learn',
        moved: `AI Build ${learn.done}/${learn.total} days checked in-app.`,
        skipped: 'AI Economy track still waiting on your outline.',
        suggestions: ['Protect the daily AI Build row before noon.'],
      },
      {
        moduleId: 'study',
        moved: `${state.mockScores.length} mocks on file.`,
        skipped: state.studySessions.filter((s) => s.track === 'GMAT').length < 2 ? 'GMAT volume light.' : 'None loud.',
        suggestions: ['Keep CAT error-log the same evening as the set.'],
      },
      {
        moduleId: 'finance',
        moved: 'Fold/INDmoney pull categorized in-app.',
        skipped: financeAudit.some((f) => f.actual > f.planned) ? 'At least one category over plan.' : 'Budget on track.',
        suggestions: financeAudit.filter((f) => f.actual > f.planned).map((f) => `Review ${f.categoryId} cap.`),
      },
      {
        moduleId: 'health',
        moved: `${state.food.length} food logs; ${state.bodyLogs.length} body logs.`,
        skipped: state.medicineLogs.length ? 'Medicine log present.' : 'Medicine weekly log is thin.',
        suggestions: ['Keep nutrition in this app, not the old sheet tabs.'],
      },
    ],
    financeAudit,
    proposedAdjustments: [
      {
        id: uid('ap'),
        kind: 'milestone_timeline',
        title: `${cadence} suggested milestone nudge`,
        summary: 'Review-and-confirm only.',
        payload: { note: 'Shift CAT sectional milestone only if mock trend stalls.' },
        status: 'pending',
        createdAt: new Date().toISOString(),
      },
    ],
  }
}
