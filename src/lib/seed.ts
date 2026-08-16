import type { LifeOSState } from '../types'
import { addDays, todayISO, uid } from './dates'
import { DEFAULT_CATEGORIES, categorizeTransaction } from './finance'
import { buildAiCurriculum } from './curriculum'
import { demoDailyEdition, demoWeeklyEdition } from './newsGenerate'

const today = todayISO()

function metricDays(): LifeOSState['healthMetrics'] {
  const rows: LifeOSState['healthMetrics'] = []
  for (let i = 13; i >= 0; i--) {
    const date = addDays(today, -i)
    const gabitSteps = 7200 + (i % 5) * 400
    const healthifySteps = 6900 + (i % 7) * 350
    rows.push(
      { date, metric: 'steps', source: 'Gabit', value: gabitSteps, unit: 'steps' },
      { date, metric: 'steps', source: 'HealthifyMe', value: healthifySteps, unit: 'steps' },
      { date, metric: 'sleep_hours', source: 'Gabit', value: 6.2 + (i % 4) * 0.4, unit: 'h' },
      { date, metric: 'resting_hr', source: 'Gabit', value: 62 + (i % 3), unit: 'bpm' },
      { date, metric: 'active_calories', source: 'Gabit', value: 380 + (i % 6) * 25, unit: 'kcal' },
    )
  }
  return rows
}

function txns(): LifeOSState['transactions'] {
  const raw: Omit<LifeOSState['transactions'][number], 'categoryId'>[] = [
    { id: 't1', date: addDays(today, -2), amount: -420, currency: 'INR', description: 'Swiggy - dinner', account: 'fold' },
    { id: 't2', date: addDays(today, -3), amount: -1860, currency: 'INR', description: 'BigBasket groceries', account: 'fold' },
    { id: 't3', date: addDays(today, -4), amount: -220, currency: 'INR', description: 'Uber to office', account: 'fold' },
    { id: 't4', date: addDays(today, -5), amount: -499, currency: 'INR', description: 'Netflix', account: 'fold' },
    { id: 't5', date: addDays(today, -6), amount: -8500, currency: 'INR', description: 'Groww SIP', account: 'indmoney' },
    { id: 't6', date: addDays(today, -7), amount: 180000, currency: 'INR', description: 'Freelance invoice payout', account: 'fold' },
    { id: 't7', date: addDays(today, -8), amount: -3200, currency: 'INR', description: 'Amazon order', account: 'fold' },
    { id: 't8', date: addDays(today, -10), amount: -1450, currency: 'INR', description: 'PharmEasy medicines', account: 'fold' },
    { id: 't9', date: addDays(today, -12), amount: -24000, currency: 'INR', description: 'Society maintenance', account: 'fold' },
    { id: 't10', date: addDays(today, -1), amount: -680, currency: 'INR', description: 'Zomato lunch', account: 'fold' },
    { id: 't11', date: addDays(today, -15), amount: -12000, currency: 'INR', description: 'Parents - family transfer', account: 'fold' },
    { id: 't12', date: addDays(today, -20), amount: -4500, currency: 'INR', description: 'IMS CAT mock pack', account: 'fold' },
  ]
  return raw.map((t) => ({ ...t, categoryId: categorizeTransaction(t.description) }))
}

export function createSeedState(): LifeOSState {
  const aiBuild = buildAiCurriculum(12)
  return {
    settings: {
      morningBriefTime: '06:30',
      nightlyBriefTime: '21:30',
      dataPullTime: '22:00',
      dailyNewsTime: '09:00',
      weeklyNewsTime: '09:00',
      monthlyReviewDay: 1,
      timezone: 'Asia/Kolkata',
    },
    emailAccounts: [
      {
        id: 'mail_work',
        label: '9-to-5',
        address: 'kavya.work@example.com',
        connected: true,
        readOnly: true,
        mappedModuleIds: ['work'],
        mappedViewIds: ['nineToFive'],
        senderRules: [],
        labelRules: [{ label: 'clients', moduleIds: ['work'] }],
      },
      {
        id: 'mail_personal',
        label: 'Personal',
        address: 'kavya.personal@example.com',
        connected: true,
        readOnly: true,
        mappedModuleIds: ['adhoc', 'family', 'relationships'],
        mappedViewIds: [],
        senderRules: [{ sender: 'bank@example.com', moduleIds: ['finance'] }],
        labelRules: [],
      },
    ],
    connectors: [
      { id: 'gmail', name: 'Gmail (up to 10 accounts)', kind: 'gmail', status: 'demo', note: 'OAuth per account. Default read-only. Map senders/labels in Settings.', readOnly: true },
      { id: 'gcal', name: 'Google Calendar', kind: 'calendar', status: 'demo', note: 'Read live. Writes only via propose-then-confirm.', readOnly: false, lastSync: today },
      { id: 'gdrive', name: 'Google Drive sheets + GoodNotes folder', kind: 'drive', status: 'demo', note: 'Reads Health OS Metrics/Goals and AI Builder Curriculum. GoodNotes PDFs read-only.', readOnly: true },
      { id: 'fold', name: 'Fold Money', kind: 'fold', status: 'demo', note: 'Live balances/holdings/transactions. Nightly 10 PM pull. Not Hexa systems.', readOnly: true, lastSync: addDays(today, -1) },
      { id: 'indmoney', name: 'INDmoney', kind: 'indmoney', status: 'demo', note: 'Holdings and transactions. Nightly 10 PM pull. No external spreadsheet.', readOnly: true, lastSync: addDays(today, -1) },
      { id: 'notion', name: 'Notion', kind: 'notion', status: 'demo', note: 'Read-only context for the chatbot. Never edits pages.', readOnly: true },
      { id: 'obsidian', name: 'Obsidian vault (synced copy)', kind: 'obsidian', status: 'needs_setup', note: 'Local REST plugin is not cloud-reachable. Point this app at a synced vault copy.', readOnly: true },
      { id: 'goodnotes', name: 'GoodNotes PDF export folder', kind: 'goodnotes', status: 'demo', note: 'Reads Drive folder exports only.', readOnly: true },
    ],
    customViews: [
      { id: 'view_hexa_personal', parentViewId: 'business', name: 'Hexa — personal time log', groupBy: 'project' },
    ],
    calendar: [
      { id: 'c1', title: 'Deep work — AI Build day 13', start: `${today}T10:00:00`, end: `${today}T12:00:00`, moduleId: 'learn', source: 'google', confirmed: true },
      { id: 'c2', title: 'Call with parents', start: `${today}T19:00:00`, end: `${today}T19:45:00`, moduleId: 'family', source: 'google', confirmed: true },
      { id: 'c3', title: 'CAT quant block', start: `${today}T07:00:00`, end: `${today}T08:00:00`, moduleId: 'study', source: 'google', confirmed: true },
    ],
    emails: [
      { id: 'e1', accountId: 'mail_work', from: 'pm@example.com', subject: 'Deck due Monday', snippet: 'Need the revised slides before 10 AM.', receivedAt: `${today}T08:12:00`, moduleIds: ['work'], urgent: true },
      { id: 'e2', accountId: 'mail_personal', from: 'school@example.com', subject: 'Sister — form reminder', snippet: 'Submit by Friday.', receivedAt: `${addDays(today, -1)}T16:40:00`, moduleIds: ['family'], urgent: false },
    ],
    tasks: [
      { id: 'k1', moduleId: 'work', viewId: 'nineToFive', title: 'Revise Monday deck', status: 'active', urgent: true, due: today, createdAt: addDays(today, -1) },
      { id: 'k2', moduleId: 'work', viewId: 'business', title: 'Log Hexa hours for last week (personal record only)', status: 'active', due: today, createdAt: addDays(today, -2) },
      { id: 'k3', moduleId: 'adhoc', title: 'Renew passport pages appointment', status: 'active', due: addDays(today, 3), createdAt: addDays(today, -4) },
      { id: 'k4', moduleId: 'passions', title: 'Ink study — 30 minutes', status: 'active', createdAt: today },
    ],
    goals: [
      {
        id: 'g_cat',
        moduleId: 'study',
        title: 'CAT 2026',
        description: 'Exam track with mocks and a materials list.',
        status: 'active',
        targetDate: '2026-11-29',
        answers: { exam: 'CAT', materials: 'Arun Sharma + IMS mocks', constraints: 'Weekday mornings only' },
        createdAt: '2026-06-01',
      },
      {
        id: 'g_gmat',
        moduleId: 'study',
        title: 'GMAT',
        description: 'Second exam track, timeline TBD in intake.',
        status: 'active',
        targetDate: '2027-01-15',
        answers: { exam: 'GMAT' },
        createdAt: '2026-07-01',
      },
    ],
    milestones: [
      { id: 'm_cat_1', goalId: 'g_cat', title: 'Quant accuracy 85% on sectional', targetDate: '2026-09-15', status: 'active' },
      { id: 'm_cat_2', goalId: 'g_cat', title: 'Full mock 99 percentile trajectory', targetDate: '2026-11-01', status: 'active' },
    ],
    actionItems: [
      { id: 'a1', goalId: 'g_cat', milestoneId: 'm_cat_1', moduleId: 'study', title: '40 CAT quant questions', cadence: 'daily', due: today, status: 'active' },
      { id: 'a2', goalId: 'g_cat', milestoneId: 'm_cat_1', moduleId: 'study', title: 'Review yesterday’s error log', cadence: 'daily', due: today, status: 'active' },
    ],
    approvals: [
      {
        id: 'ap1',
        kind: 'calendar',
        title: 'Block Friday evening for family dinner',
        summary: 'Proposed calendar event, not created until you confirm.',
        payload: { title: 'Family dinner', start: `${addDays(today, 5)}T19:30:00`, end: `${addDays(today, 5)}T21:30:00`, moduleId: 'family' },
        status: 'pending',
        createdAt: today,
      },
      {
        id: 'ap2',
        kind: 'action_items',
        title: 'AI Economy track — suggested week-1 actions',
        summary: 'Generated from goal intake. Nothing is live until you approve.',
        payload: { titles: ['Outline 8-week reading list', 'Pick 3 newsletters'] },
        status: 'pending',
        createdAt: today,
      },
    ],
    healthMetrics: metricDays(),
    healthGoals: [
      { metric: 'steps', target: 8000, unit: 'steps' },
      { metric: 'sleep_hours', target: 7.5, unit: 'h' },
      { metric: 'active_calories', target: 450, unit: 'kcal' },
    ],
    food: [
      { id: 'f1', date: today, text: 'Poha + eggs; dal rice; Greek yogurt', calories: 1680, protein: 92, fibre: 28 },
      { id: 'f2', date: addDays(today, -1), text: 'Smoothie; chicken bowl; paneer wrap', calories: 1840, protein: 108, fibre: 24 },
    ],
    mealPlans: [],
    medicines: [
      { id: 'med1', name: 'Vitamin D', dosage: '60k IU', schedule: 'Weekly, Sunday', startsOn: '2026-07-01', endsOn: '2026-12-31' },
      { id: 'med2', name: 'Iron', dosage: 'as prescribed', schedule: 'Mon/Thu', startsOn: '2026-08-01' },
    ],
    medicineLogs: [
      { id: 'ml1', weekStart: addDays(today, -7), medicineId: 'med1', notes: 'Taken', adherence: 'full' },
    ],
    bodyLogs: [
      { id: 'b1', date: addDays(today, -14), weightKg: 58.6, waistCm: 68 },
      { id: 'b2', date: addDays(today, -7), weightKg: 58.3, waistCm: 67.5 },
    ],
    categories: DEFAULT_CATEGORIES,
    transactions: txns(),
    holdings: [
      { id: 'h1', name: 'Nifty 50 index fund', assetClass: 'mutual_funds', value: 420000, goalId: 'ig_travel' },
      { id: 'h2', name: 'SGB', assetClass: 'gold', value: 180000, goalId: 'ig_angel' },
      { id: 'h3', name: 'Smallcase — quality', assetClass: 'smallcase', value: 95000, goalId: 'ig_travel' },
      { id: 'h4', name: 'US ETF (global)', assetClass: 'global_stocks', value: 210000, goalId: 'ig_angel' },
      { id: 'h5', name: 'Liquid fund', assetClass: 'mutual_funds', value: 150000 },
    ],
    investmentGoals: [
      { id: 'ig_travel', name: 'Travel fund', target: 800000 },
      { id: 'ig_angel', name: 'Angel-investing fund', target: 1500000 },
    ],
    budgets: [
      {
        id: 'bud_q3',
        timeframe: 'quarter',
        start: '2026-07-01',
        end: '2026-09-30',
        approved: true,
        allocations: [
          { categoryId: 'dining', amount: 18000 },
          { categoryId: 'groceries', amount: 24000 },
          { categoryId: 'shopping', amount: 15000 },
          { categoryId: 'transport', amount: 9000 },
          { categoryId: 'education', amount: 12000 },
          { categoryId: 'family', amount: 30000 },
        ],
      },
    ],
    balances: [
      { source: 'fold', name: 'Fold wallet + bank', amount: 84250 },
      { source: 'indmoney', name: 'INDmoney cash', amount: 22100 },
    ],
    aiBuild,
    studySessions: [
      { id: 'ss1', track: 'CAT', date: addDays(today, -1), minutes: 75, notes: 'Arithmetic — mixtures' },
      { id: 'ss2', track: 'GMAT', date: addDays(today, -3), minutes: 50, notes: 'CR weakening' },
    ],
    studyMaterials: [
      { id: 'sm1', track: 'CAT', title: 'Arun Sharma Quant', kind: 'book' },
      { id: 'sm2', track: 'CAT', title: 'IMS mocks', kind: 'course' },
      { id: 'sm3', track: 'GMAT', title: 'OG + Official mocks', kind: 'book' },
    ],
    mockScores: [
      { id: 'ms1', track: 'CAT', date: '2026-07-20', score: 92 },
      { id: 'ms2', track: 'CAT', date: '2026-08-03', score: 94 },
      { id: 'ms3', track: 'GMAT', date: '2026-07-28', score: 705 },
    ],
    people: [
      { id: 'p1', circle: 'family', name: 'Amma', relation: 'Mother', birthday: '1968-11-02', specialDays: [] },
      { id: 'p2', circle: 'family', name: 'Nanna', relation: 'Father', birthday: '1965-04-18', specialDays: [] },
      { id: 'p3', circle: 'family', name: 'Akka', relation: 'Sister', birthday: '1994-09-09', specialDays: [] },
      { id: 'p4', circle: 'relationships', name: 'Ananya', relation: 'Friend', birthday: '1998-08-20', specialDays: [{ label: 'Met in college', date: '2016-07-14' }] },
    ],
    briefs: [],
    news: [demoDailyEdition(today, 1), demoWeeklyEdition(today, 1)],
    reviews: [
      {
        id: 'rev_jul',
        cadence: 'monthly',
        periodStart: '2026-07-01',
        periodEnd: '2026-07-31',
        generatedAt: '2026-08-01',
        summary:
          'July: CAT mocks moved; AI Build had not started yet; dining ran hot versus the Q3 plan; family time was consistent on Sundays.',
        perModule: [
          { moduleId: 'study', moved: 'Two CAT mocks logged.', skipped: 'GMAT CR volume thin.', suggestions: ['Keep weekday 7 AM quant block'] },
          { moduleId: 'finance', moved: 'SIP executed.', skipped: 'No travel-fund top-up.', suggestions: ['Trim dining 8% next month'] },
          { moduleId: 'health', moved: 'Sleep mean 6.6h.', skipped: 'Medicine weekly log missed one week.', suggestions: ['Sunday vitamin D plus log'] },
        ],
        proposedAdjustments: [],
      },
    ],
    chat: [
      {
        id: uid('chat'),
        role: 'assistant',
        text: 'I can see your nine modules, calendar, goals, and the demo finance/health pulls. I will not send mail, move money, or write to Notion/Obsidian/GoodNotes. Tell me what changed in your life if you want a recalibration proposal.',
        createdAt: `${today}T06:31:00`,
      },
    ],
    anomalies: [
      { id: 'an1', createdAt: today, moduleId: 'health', text: 'Sleep average is under 7h across the last week.' },
      { id: 'an2', createdAt: today, moduleId: 'finance', text: 'Dining is tracking ahead of the Q3 monthly run-rate.' },
    ],
    customFeeds: [],
    customRefs: [],
    lastFinancePull: addDays(today, -1),
    lastHealthPull: addDays(today, -1),
  }
}

export const STORAGE_KEY = 'kavya-lifeos-v1'
