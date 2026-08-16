import type { ChatMessage, LifeOSState, RecalibrationDraft } from '../types'
import { spendByCategory } from './finance'
import { correlateSleepSteps, flagPatterns, seriesFor } from './health'
import { uid } from './dates'
import { progressFor } from './curriculum'

export interface AssistantReply {
  message: ChatMessage
  recalibration?: RecalibrationDraft
}

const CHANGE_RE = /\b(started|starting|ended|ending|changed|different now|new job|new routine|mornings look)\b/i

export function replyTo(state: LifeOSState, text: string, mode: ChatMessage['mode'] = 'chat'): AssistantReply {
  const createdAt = new Date().toISOString()
  if (mode === 'recalibration' || CHANGE_RE.test(text)) {
    return {
      message: {
        id: uid('chat'),
        role: 'assistant',
        createdAt,
        mode: 'recalibration',
        text: recalibrationQuestions(text),
      },
    }
  }
  if (mode === 'finance-insight' || /overspend|investments split|budget|spend/i.test(text)) {
    return { message: { id: uid('chat'), role: 'assistant', createdAt, mode: 'finance-insight', text: financeInsight(state, text) } }
  }
  if (/sleep|steps|health/i.test(text)) {
    return { message: { id: uid('chat'), role: 'assistant', createdAt, text: healthInsight(state) } }
  }
  if (/where.*(pick|leave off|resume)|obsidian|notion|goodnotes/i.test(text)) {
    return { message: { id: uid('chat'), role: 'assistant', createdAt, text: knowledgeHint(state) } }
  }
  if (/ai build|learn/i.test(text)) {
    const p = progressFor(state.aiBuild)
    const next = state.aiBuild.find((r) => !r.done)
    return {
      message: {
        id: uid('chat'),
        role: 'assistant',
        createdAt,
        text: `AI Build is ${p.pct}% (${p.done}/${p.total}). Next: day ${next?.programDay} — ${next?.task}. I will not mark it done unless you do.`,
      },
    }
  }
  return {
    message: {
      id: uid('chat'),
      role: 'assistant',
      createdAt,
      text: overview(state, text),
    },
  }
}

function overview(state: LifeOSState, text: string): string {
  const pending = state.approvals.filter((a) => a.status === 'pending').length
  const actions = state.actionItems.filter((a) => a.status === 'active').length
  return `Noted: “${text.slice(0, 140)}”. Active actions: ${actions}. Pending approvals: ${pending}. I stay advisory — confirm anything that would leave this app. Ask about spend, sleep, AI Build, or say that a routine changed to start recalibration.`
}

function recalibrationQuestions(text: string): string {
  return `I heard a life change in “${text}”. Before I propose anything:\n1. What exactly started, ended, or shifted?\n2. What does it replace (if anything)?\n3. How long do you expect this to run?\n4. Which modules should move — work, health, study, family, or several?\nAnswer in one note. I will then queue calendar blocks and milestone date edits for your approval. Nothing applies itself.`
}

export function draftRecalibration(answers: string): RecalibrationDraft {
  return {
    change: answers,
    proposedCalendar: [
      {
        title: 'Protected morning block (proposed)',
        start: new Date().toISOString(),
        end: new Date(Date.now() + 90 * 60 * 1000).toISOString(),
        moduleId: 'work',
        source: 'proposed',
      },
    ],
    proposedMilestoneEdits: [],
  }
}

function financeInsight(state: LifeOSState, text: string): string {
  const budget = state.budgets[0]
  if (!budget) return 'No budget is set yet.'
  const actual = spendByCategory(state.transactions, budget.start, budget.end)
  const lines = budget.allocations.map((a) => {
    const spent = actual[a.categoryId] ?? 0
    const cat = state.categories.find((c) => c.id === a.categoryId)?.name ?? a.categoryId
    const pct = a.amount ? Math.round((spent / a.amount) * 100) : 0
    return `${cat}: ₹${spent.toLocaleString('en-IN')} of ₹${a.amount.toLocaleString('en-IN')} (${pct}%)`
  })
  const holdingsByGoal = state.investmentGoals.map((g) => {
    const v = state.holdings.filter((h) => h.goalId === g.id).reduce((s, h) => s + h.value, 0)
    return `${g.name}: ₹${v.toLocaleString('en-IN')} / ₹${g.target.toLocaleString('en-IN')}`
  })
  if (/split by goal/i.test(text)) {
    return `Investments by named goal:\n${holdingsByGoal.join('\n')}\nUnassigned: ₹${state.holdings.filter((h) => !h.goalId).reduce((s, h) => s + h.value, 0).toLocaleString('en-IN')}`
  }
  return `Q3 budget vs actual (Fold + INDmoney, app taxonomy):\n${lines.join('\n')}\nDining is the usual overshoot if you are asking why the quarter feels loud. I will not move money.`
}

function healthInsight(state: LifeOSState): string {
  const flags = flagPatterns(state.healthMetrics)
  const corr = correlateSleepSteps(state.healthMetrics)
  const steps = seriesFor(state.healthMetrics, 'steps').at(-1)
  return [flags.join(' ') || 'No sharp biometric flags.', corr, steps ? `Latest resolved steps (highest source that day): ${Math.round(steps.value)}.` : '']
    .filter(Boolean)
    .join(' ')
}

function knowledgeHint(state: LifeOSState): string {
  const next = state.aiBuild.find((r) => !r.done)
  const passion = state.tasks.find((t) => t.moduleId === 'passions' && t.status !== 'done')
  return `Read-only context: Notion/Obsidian/GoodNotes are never edited from here. Obsidian still needs a synced vault copy (${state.connectors.find((c) => c.kind === 'obsidian')?.status}). Suggested next step: ${next ? `AI Build day ${next.programDay} — ${next.task}` : 'no open AI Build row'}${passion ? `; passions — ${passion.title}` : ''}.`
}
