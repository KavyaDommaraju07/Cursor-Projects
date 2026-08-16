import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  type ReactNode,
} from 'react'
import type {
  ActionItem,
  Approval,
  BodyLog,
  ChatMessage,
  CustomView,
  FoodEntry,
  Goal,
  LifeOSState,
  Medicine,
  MedicineWeeklyLog,
  MockScore,
  ModuleId,
  Person,
  Settings,
  StudySession,
  Task,
} from '../types'
import { createSeedState, STORAGE_KEY } from '../lib/seed'
import { uid } from '../lib/dates'
import { buildMorningBrief, buildNightlyBrief } from '../lib/briefs'
import { categorizeTransaction } from '../lib/finance'
import { draftRecalibration, replyTo } from '../lib/assistant'
import { buildReview } from '../lib/reviews'
import { generateDailyEdition, generateWeeklyEdition } from '../lib/newsGenerate'
import { flagPatterns } from '../lib/health'

type Action =
  | { type: 'hydrate'; state: LifeOSState }
  | { type: 'patch'; patch: Partial<LifeOSState> }
  | { type: 'replace'; state: LifeOSState }

function reducer(state: LifeOSState, action: Action): LifeOSState {
  switch (action.type) {
    case 'hydrate':
    case 'replace':
      return action.state
    case 'patch':
      return { ...state, ...action.patch }
    default:
      return state
  }
}

function load(): LifeOSState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) return { ...createSeedState(), ...JSON.parse(raw) }
  } catch {
    /* demo */
  }
  return createSeedState()
}

interface Store {
  state: LifeOSState
  completeTask: (id: string) => void
  completeAction: (id: string) => void
  toggleAiBuild: (id: string) => void
  addTask: (task: Omit<Task, 'id' | 'createdAt' | 'status'> & { status?: Task['status'] }) => void
  addFood: (entry: Omit<FoodEntry, 'id'>) => void
  addBodyLog: (entry: Omit<BodyLog, 'id'>) => void
  addMedicine: (m: Omit<Medicine, 'id'>) => void
  addMedicineLog: (m: Omit<MedicineWeeklyLog, 'id'>) => void
  decideApproval: (id: string, status: Approval['status'], editedSummary?: string) => void
  generateMorning: () => void
  generateNightly: (thought?: string) => void
  saveClosingThought: (briefId: string, thought: string) => void
  runTenPmPull: () => void
  generateNews: (kind: 'daily' | 'weekly') => void
  chat: (text: string, mode?: ChatMessage['mode']) => void
  finishRecalibration: (answers: string) => void
  startGoalIntake: (moduleId: ModuleId, title: string) => void
  answerGoalIntake: (goalId: string, answers: Record<string, string>) => void
  updateSettings: (s: Partial<Settings>) => void
  mapEmail: (accountId: string, moduleIds: ModuleId[]) => void
  addCustomView: (v: Omit<CustomView, 'id'>) => void
  addCategory: (name: string) => void
  addCustomFeed: (url: string, topic: string) => void
  bookmarkNews: (editionDate: string, headline: string, notes: string) => void
  runReview: (cadence: 'monthly' | 'quarterly' | 'annual') => void
  proposeMealPlan: (preferences: string) => void
  addStudySession: (s: Omit<StudySession, 'id'>) => void
  addMockScore: (s: Omit<MockScore, 'id'>) => void
  addPerson: (p: Omit<Person, 'id'>) => void
  resetDemo: () => void
}

const Ctx = createContext<Store | null>(null)

export function LifeOSProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, undefined, load)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  }, [state])

  const patch = useCallback((p: Partial<LifeOSState>) => dispatch({ type: 'patch', patch: p }), [])

  const completeTask = useCallback(
    (id: string) => {
      patch({
        tasks: state.tasks.map((t) =>
          t.id === id ? { ...t, status: 'done', completedAt: new Date().toISOString() } : t,
        ),
      })
    },
    [patch, state.tasks],
  )

  const completeAction = useCallback(
    (id: string) => {
      patch({
        actionItems: state.actionItems.map((t) =>
          t.id === id ? { ...t, status: 'done', completedAt: new Date().toISOString() } : t,
        ),
      })
    },
    [patch, state.actionItems],
  )

  const toggleAiBuild = useCallback(
    (id: string) => {
      patch({
        aiBuild: state.aiBuild.map((r) => (r.id === id ? { ...r, done: !r.done } : r)),
      })
    },
    [patch, state.aiBuild],
  )

  const addTask: Store['addTask'] = useCallback(
    (task) => {
      patch({
        tasks: [
          ...state.tasks,
          { ...task, id: uid('task'), createdAt: new Date().toISOString(), status: task.status ?? 'active' },
        ],
      })
    },
    [patch, state.tasks],
  )

  const addFood: Store['addFood'] = useCallback(
    (entry) => patch({ food: [...state.food, { ...entry, id: uid('food') }] }),
    [patch, state.food],
  )
  const addBodyLog: Store['addBodyLog'] = useCallback(
    (entry) => patch({ bodyLogs: [...state.bodyLogs, { ...entry, id: uid('body') }] }),
    [patch, state.bodyLogs],
  )
  const addMedicine: Store['addMedicine'] = useCallback(
    (m) => patch({ medicines: [...state.medicines, { ...m, id: uid('med') }] }),
    [patch, state.medicines],
  )
  const addMedicineLog: Store['addMedicineLog'] = useCallback(
    (m) => patch({ medicineLogs: [...state.medicineLogs, { ...m, id: uid('mlog') }] }),
    [patch, state.medicineLogs],
  )

  const decideApproval: Store['decideApproval'] = useCallback(
    (id, status, editedSummary) => {
      const item = state.approvals.find((a) => a.id === id)
      if (!item) return
      let calendar = state.calendar
      let actionItems = state.actionItems
      let mealPlans = state.mealPlans
      if (status === 'approved' || status === 'edited') {
        if (item.kind === 'calendar') {
          const p = item.payload as { title: string; start: string; end: string; moduleId?: ModuleId }
          calendar = [
            ...calendar,
            {
              id: uid('cal'),
              title: p.title,
              start: p.start,
              end: p.end,
              moduleId: p.moduleId,
              source: 'google',
              confirmed: true,
            },
          ]
        }
        if (item.kind === 'action_items') {
          const p = item.payload as { titles: string[]; moduleId?: ModuleId; goalId?: string }
          const extras: ActionItem[] = (p.titles ?? []).map((title) => ({
            id: uid('act'),
            goalId: p.goalId ?? 'manual',
            moduleId: p.moduleId ?? 'adhoc',
            title,
            cadence: 'once',
            status: 'active',
          }))
          actionItems = [...actionItems, ...extras]
        }
        if (item.kind === 'meal_plan') {
          mealPlans = mealPlans.map((m) => (m.id === (item.payload as { id?: string }).id ? { ...m, status: 'approved' } : m))
        }
      }
      patch({
        calendar,
        actionItems,
        mealPlans,
        approvals: state.approvals.map((a) =>
          a.id === id
            ? {
                ...a,
                status,
                summary: editedSummary ?? a.summary,
                decidedAt: new Date().toISOString(),
              }
            : a,
        ),
      })
    },
    [patch, state],
  )

  const generateMorning = useCallback(() => {
    const brief = buildMorningBrief(state)
    patch({ briefs: [...state.briefs.filter((b) => !(b.kind === 'morning' && b.date === brief.date)), brief] })
  }, [patch, state])

  const generateNightly = useCallback(
    (thought?: string) => {
      const brief = buildNightlyBrief(state, undefined, thought)
      patch({ briefs: [...state.briefs.filter((b) => !(b.kind === 'nightly' && b.date === brief.date)), brief] })
    },
    [patch, state],
  )

  const saveClosingThought = useCallback(
    (briefId: string, thought: string) => {
      patch({
        briefs: state.briefs.map((b) => (b.id === briefId ? { ...b, closingThought: thought } : b)),
      })
    },
    [patch, state.briefs],
  )

  const runTenPmPull = useCallback(() => {
    const now = new Date().toISOString()
    const anomalies = [
      ...state.anomalies,
      ...flagPatterns(state.healthMetrics).map((text) => ({
        id: uid('an'),
        createdAt: now,
        moduleId: 'health' as const,
        text,
      })),
    ]
    const recategorized = state.transactions.map((t) => ({
      ...t,
      categoryId: categorizeTransaction(t.description, t.rawCategory, state.categories),
    }))
    patch({
      lastFinancePull: now,
      lastHealthPull: now,
      transactions: recategorized,
      anomalies,
      connectors: state.connectors.map((c) =>
        c.kind === 'fold' || c.kind === 'indmoney' || c.kind === 'drive' ? { ...c, lastSync: now, status: 'demo' } : c,
      ),
    })
  }, [patch, state])

  const generateNews = useCallback(
    (kind: 'daily' | 'weekly') => {
      const n = state.news.filter((e) => e.kind === kind).length + 1
      const date = new Date().toISOString().slice(0, 10)
      const edition = kind === 'daily' ? generateDailyEdition(date, n) : generateWeeklyEdition(date, n)
      patch({ news: [...state.news, edition] })
    },
    [patch, state.news],
  )

  const chat: Store['chat'] = useCallback(
    (text, mode = 'chat') => {
      const user: ChatMessage = { id: uid('chat'), role: 'user', text, createdAt: new Date().toISOString(), mode }
      const { message } = replyTo(state, text, mode)
      patch({ chat: [...state.chat, user, message] })
    },
    [patch, state],
  )

  const finishRecalibration = useCallback(
    (answers: string) => {
      const draft = draftRecalibration(answers)
      const approval: Approval = {
        id: uid('ap'),
        kind: 'recalibration',
        title: 'Life recalibration proposal',
        summary: answers.slice(0, 180),
        payload: draft,
        status: 'pending',
        createdAt: new Date().toISOString(),
      }
      patch({
        approvals: [...state.approvals, approval],
        chat: [
          ...state.chat,
          {
            id: uid('chat'),
            role: 'assistant',
            createdAt: new Date().toISOString(),
            mode: 'recalibration',
            text: 'Queued a recalibration proposal (calendar block + any milestone notes) in Approvals. Nothing is live until you confirm.',
          },
        ],
      })
    },
    [patch, state.approvals, state.chat],
  )

  const startGoalIntake = useCallback(
    (moduleId: ModuleId, title: string) => {
      const goal: Goal = {
        id: uid('goal'),
        moduleId,
        title,
        description: '',
        status: 'draft',
        answers: {},
        createdAt: new Date().toISOString(),
      }
      patch({
        goals: [...state.goals, goal],
        chat: [
          ...state.chat,
          {
            id: uid('chat'),
            role: 'assistant',
            createdAt: new Date().toISOString(),
            mode: 'goal-intake',
            text: `Goal “${title}” in ${moduleId} is in draft. Tell me: what you already have (materials/progress), target timeline, constraints, and anything that must be included. I will propose milestones and actions for approval — I will not invent a goal you did not set.`,
          },
        ],
      })
    },
    [patch, state.chat, state.goals],
  )

  const answerGoalIntake = useCallback(
    (goalId: string, answers: Record<string, string>) => {
      const goal = state.goals.find((g) => g.id === goalId)
      if (!goal) return
      const titles = [
        `Milestone: first checkpoint for ${goal.title}`,
        `Weekly action toward ${goal.title}`,
      ]
      const approval: Approval = {
        id: uid('ap'),
        kind: 'action_items',
        title: `Suggested plan for ${goal.title}`,
        summary: 'Milestones + actions. Edit or reject before they go live.',
        payload: { titles, moduleId: goal.moduleId, goalId },
        status: 'pending',
        createdAt: new Date().toISOString(),
      }
      patch({
        goals: state.goals.map((g) => (g.id === goalId ? { ...g, answers, status: 'active' } : g)),
        approvals: [...state.approvals, approval],
        milestones: [
          ...state.milestones,
          {
            id: uid('ms'),
            goalId,
            title: `Checkpoint — ${goal.title}`,
            targetDate: answers.timeline || new Date().toISOString().slice(0, 10),
            status: 'active',
            resources: answers.resources
              ? [{ title: 'Resource from intake', url: answers.resources }]
              : undefined,
          },
        ],
      })
    },
    [patch, state],
  )

  const updateSettings: Store['updateSettings'] = useCallback(
    (s) => patch({ settings: { ...state.settings, ...s } }),
    [patch, state.settings],
  )

  const mapEmail = useCallback(
    (accountId: string, moduleIds: ModuleId[]) => {
      patch({
        emailAccounts: state.emailAccounts.map((a) =>
          a.id === accountId ? { ...a, mappedModuleIds: moduleIds } : a,
        ),
      })
    },
    [patch, state.emailAccounts],
  )

  const addCustomView = useCallback(
    (v: Omit<CustomView, 'id'>) => patch({ customViews: [...state.customViews, { ...v, id: uid('view') }] }),
    [patch, state.customViews],
  )

  const addCategory = useCallback(
    (name: string) => {
      const id = name.toLowerCase().replace(/\s+/g, '_')
      patch({ categories: [...state.categories, { id, name, kind: 'spend' }] })
    },
    [patch, state.categories],
  )

  const addCustomFeed = useCallback(
    (url: string, topic: string) => {
      patch({ customFeeds: [...state.customFeeds, { id: uid('feed'), url, topic }] })
    },
    [patch, state.customFeeds],
  )

  const bookmarkNews = useCallback(
    (editionDate: string, headline: string, notes: string) => {
      patch({
        news: state.news.map((ed) => {
          if (ed.kind !== 'weekly' || ed.edition_date !== editionDate) return ed
          return {
            ...ed,
            sections: ed.sections.map((s) => ({
              ...s,
              articles: s.articles?.map((a) =>
                a.headline === headline ? { ...a, bookmarked: true, notes } : a,
              ),
            })),
          }
        }),
      })
    },
    [patch, state.news],
  )

  const runReview = useCallback(
    (cadence: 'monthly' | 'quarterly' | 'annual') => {
      const end = new Date().toISOString().slice(0, 10)
      const start =
        cadence === 'monthly' ? end.slice(0, 8) + '01' : cadence === 'annual' ? end.slice(0, 4) + '-01-01' : '2026-07-01'
      const review = buildReview(state, cadence, start, end)
      patch({
        reviews: [...state.reviews, review],
        approvals: [...state.approvals, ...review.proposedAdjustments],
      })
    },
    [patch, state],
  )

  const proposeMealPlan = useCallback(
    (preferences: string) => {
      const recent = state.food.slice(-5).map((f) => f.text).join('; ')
      const plan = {
        id: uid('meal'),
        createdAt: new Date().toISOString(),
        preferences,
        status: 'pending' as const,
        days: ['Mon', 'Tue', 'Wed'].map((day) => ({
          day,
          meals: [
            `Breakfast matching ${preferences || 'your usual'} (history: ${recent.slice(0, 80) || 'no journal yet'})`,
            'Lunch: high protein, fibre-forward',
            'Dinner: lighter, aligned to active health goals',
          ],
        })),
      }
      patch({
        mealPlans: [...state.mealPlans, plan],
        approvals: [
          ...state.approvals,
          {
            id: uid('ap'),
            kind: 'meal_plan',
            title: 'Meal plan draft',
            summary: preferences,
            payload: { id: plan.id },
            status: 'pending',
            createdAt: new Date().toISOString(),
          },
        ],
      })
    },
    [patch, state],
  )

  const addStudySession = useCallback(
    (s: Omit<StudySession, 'id'>) => patch({ studySessions: [...state.studySessions, { ...s, id: uid('ss') }] }),
    [patch, state.studySessions],
  )
  const addMockScore = useCallback(
    (s: Omit<MockScore, 'id'>) => patch({ mockScores: [...state.mockScores, { ...s, id: uid('ms') }] }),
    [patch, state.mockScores],
  )
  const addPerson = useCallback(
    (p: Omit<Person, 'id'>) => patch({ people: [...state.people, { ...p, id: uid('p') }] }),
    [patch, state.people],
  )

  const resetDemo = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY)
    dispatch({ type: 'replace', state: createSeedState() })
  }, [])

  const value = useMemo(
    () => ({
      state,
      completeTask,
      completeAction,
      toggleAiBuild,
      addTask,
      addFood,
      addBodyLog,
      addMedicine,
      addMedicineLog,
      decideApproval,
      generateMorning,
      generateNightly,
      saveClosingThought,
      runTenPmPull,
      generateNews,
      chat,
      finishRecalibration,
      startGoalIntake,
      answerGoalIntake,
      updateSettings,
      mapEmail,
      addCustomView,
      addCategory,
      addCustomFeed,
      bookmarkNews,
      runReview,
      proposeMealPlan,
      addStudySession,
      addMockScore,
      addPerson,
      resetDemo,
    }),
    [
      state,
      completeTask,
      completeAction,
      toggleAiBuild,
      addTask,
      addFood,
      addBodyLog,
      addMedicine,
      addMedicineLog,
      decideApproval,
      generateMorning,
      generateNightly,
      saveClosingThought,
      runTenPmPull,
      generateNews,
      chat,
      finishRecalibration,
      startGoalIntake,
      answerGoalIntake,
      updateSettings,
      mapEmail,
      addCustomView,
      addCategory,
      addCustomFeed,
      bookmarkNews,
      runReview,
      proposeMealPlan,
      addStudySession,
      addMockScore,
      addPerson,
      resetDemo,
    ],
  )

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useLifeOS() {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('useLifeOS outside provider')
  return ctx
}
