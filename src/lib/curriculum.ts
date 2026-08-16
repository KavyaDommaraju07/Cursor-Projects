import type { CurriculumRow } from '../types'
import { addDays } from './dates'

const START = '2026-08-04'

const PHASES: { phase: 1 | 2 | 3 | 4; weeks: [number, number]; label: string }[] = [
  { phase: 1, weeks: [1, 4], label: 'Foundations' },
  { phase: 2, weeks: [5, 8], label: 'Tool Fluency' },
  { phase: 3, weeks: [9, 14], label: 'The Tool Landscape & Agent Systems' },
  { phase: 4, weeks: [15, 21], label: 'Projects & Capstones' },
]

const RESOURCES = [
  { title: 'Karpathy — Neural Nets: Zero to Hero', url: 'https://karpathy.ai/zero-to-hero.html' },
  { title: 'fast.ai Practical Deep Learning', url: 'https://course.fast.ai/' },
  { title: 'Anthropic docs', url: 'https://docs.anthropic.com/' },
  { title: 'OpenAI API guide', url: 'https://platform.openai.com/docs' },
  { title: 'LangChain agents', url: 'https://python.langchain.com/docs/tutorials/agents/' },
  { title: 'Hugging Face course', url: 'https://huggingface.co/learn/nlp-course' },
  { title: 'The Batch', url: 'https://www.deeplearning.ai/the-batch/' },
  { title: 'Import AI', url: 'https://importai.substack.com/' },
  { title: 'Stratechery', url: 'https://stratechery.com/' },
  { title: 'Prompt engineering guide', url: 'https://www.promptingguide.ai/' },
]

const TASKS_BY_PHASE: Record<1 | 2 | 3 | 4, string[]> = {
  1: [
    'Read the mental model: tokens, context windows, and why evals beat vibes',
    'Set up a local scratch repo and ship a one-file LLM call',
    'Write a prompt that fails, then repair it with constraints and examples',
    'Log every experiment: input, model, temperature, result',
    'Build a tiny RAG over five of your own notes (read-only)',
    'Compare two models on the same five tasks and write the takeaway',
    'Weekly review: what you can now explain without notes',
  ],
  2: [
    'Tool day: structured output / JSON schema end-to-end',
    'Tool day: function calling with a mock calendar (propose-only)',
    'Tool day: embeddings + retrieval over a Drive PDF export',
    'Tool day: eval harness — 20 golden cases, pass/fail table',
    'Ship a CLI that drafts, never executes, an action',
    'Trace one failure in production-shaped logs',
    'Weekly fluency demo: 8-minute recorded walkthrough',
  ],
  3: [
    'Map the agent landscape: planner, tools, memory, critic',
    'Read one paper/post and extract the architecture diagram',
    'Build a multi-tool agent with hard approval gating',
    'Add a memory store that never writes back to Notion/Obsidian',
    'Red-team the agent: prompt injection on a fake tool',
    'Cost/latency budget for a daily brief pipeline',
    'Write the “when not to agent” decision memo',
  ],
  4: [
    'Capstone spike: pick the LifeOS slice you will actually ship',
    'Spec the data contracts and the approval queue',
    'Implement the happy path with fixtures, no live credentials required',
    'Add evals against yesterday’s golden cases',
    'Polish UX for phone + laptop',
    'Write the ship note: what is demo vs live connector',
    'Demo day: record, retro, park next-cycle work',
  ],
}

export function buildAiCurriculum(doneThroughDay = 12): CurriculumRow[] {
  const rows: CurriculumRow[] = []
  for (let day = 0; day < 147; day++) {
    const week = Math.floor(day / 7) + 1
    const phase = PHASES.find((p) => week >= p.weeks[0] && week <= p.weeks[1]) ?? PHASES[0]
    const palette = TASKS_BY_PHASE[phase.phase]
    const task = palette[day % palette.length]
    const resource = RESOURCES[day % RESOURCES.length]
    rows.push({
      id: `aibuild_${day + 1}`,
      phase: phase.phase,
      week,
      date: addDays(START, day),
      task: `${phase.label}: ${task}`,
      resourceUrl: resource.url,
      takeaway: `After day ${day + 1}, explain ${task.replace(/^[^:]+:\s*/, '').toLowerCase()} and point to ${resource.title}.`,
      done: day < doneThroughDay,
      programDay: day + 1,
    })
  }
  return rows
}

export function progressFor(
  rows: CurriculumRow[],
  pred: (r: CurriculumRow) => boolean = () => true,
): { done: number; total: number; pct: number } {
  const slice = rows.filter(pred)
  const done = slice.filter((r) => r.done).length
  const total = slice.length
  return { done, total, pct: total ? Math.round((done / total) * 100) : 0 }
}
