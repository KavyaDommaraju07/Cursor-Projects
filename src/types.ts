export type ModuleId =
  | 'work'
  | 'health'
  | 'finance'
  | 'learn'
  | 'study'
  | 'passions'
  | 'relationships'
  | 'family'
  | 'adhoc'

export type WorkViewId = 'nineToFive' | 'freelancing' | 'business' | 'sideHustles'

export type ApprovalKind =
  | 'action_items'
  | 'calendar'
  | 'email'
  | 'milestone_timeline'
  | 'budget_adjustment'
  | 'meal_plan'
  | 'recalibration'

export type ApprovalStatus = 'pending' | 'approved' | 'edited' | 'rejected'

export type GoalStatus = 'draft' | 'active' | 'paused' | 'completed'

export type ActionStatus = 'proposed' | 'active' | 'done' | 'skipped'

export interface Settings {
  morningBriefTime: string
  nightlyBriefTime: string
  dataPullTime: string
  dailyNewsTime: string
  weeklyNewsTime: string
  monthlyReviewDay: number
  timezone: string
}

export interface EmailAccount {
  id: string
  label: string
  address: string
  connected: boolean
  readOnly: true
  mappedModuleIds: ModuleId[]
  mappedViewIds: string[]
  senderRules: { sender: string; moduleIds: ModuleId[] }[]
  labelRules: { label: string; moduleIds: ModuleId[] }[]
}

export interface ConnectorStatus {
  id: string
  name: string
  kind:
    | 'gmail'
    | 'calendar'
    | 'drive'
    | 'fold'
    | 'indmoney'
    | 'notion'
    | 'obsidian'
    | 'goodnotes'
  status: 'connected' | 'demo' | 'needs_setup'
  note: string
  lastSync?: string
  readOnly: boolean
}

export interface CalendarEvent {
  id: string
  title: string
  start: string
  end: string
  allDay?: boolean
  moduleId?: ModuleId
  source: 'google' | 'proposed' | 'local'
  confirmed: boolean
}

export interface EmailMeta {
  id: string
  accountId: string
  from: string
  subject: string
  snippet: string
  receivedAt: string
  moduleIds: ModuleId[]
  urgent: boolean
}

export interface Task {
  id: string
  moduleId: ModuleId
  viewId?: string
  title: string
  notes?: string
  due?: string
  status: ActionStatus
  urgent?: boolean
  goalId?: string
  createdAt: string
  completedAt?: string
}

export interface CustomView {
  id: string
  parentViewId: WorkViewId
  name: string
  groupBy?: 'client' | 'project' | 'status'
  filter?: string
}

export interface Goal {
  id: string
  moduleId: ModuleId
  viewId?: string
  title: string
  description: string
  status: GoalStatus
  targetDate?: string
  answers: Record<string, string>
  createdAt: string
}

export interface Milestone {
  id: string
  goalId: string
  title: string
  targetDate: string
  status: GoalStatus
  resources?: { title: string; url: string }[]
}

export interface ActionItem {
  id: string
  goalId: string
  milestoneId?: string
  moduleId: ModuleId
  title: string
  cadence: 'daily' | 'weekly' | 'once'
  due?: string
  status: ActionStatus
  completedAt?: string
}

export interface Approval {
  id: string
  kind: ApprovalKind
  title: string
  summary: string
  payload: unknown
  status: ApprovalStatus
  createdAt: string
  decidedAt?: string
}

export interface HealthMetricRow {
  date: string
  metric: string
  source: string
  value: number
  unit: string
}

export interface HealthGoalRow {
  metric: string
  target: number
  unit: string
}

export interface FoodEntry {
  id: string
  date: string
  text: string
  calories: number
  protein: number
  fibre: number
}

export interface MealPlan {
  id: string
  createdAt: string
  preferences: string
  days: { day: string; meals: string[] }[]
  status: ApprovalStatus
}

export interface Medicine {
  id: string
  name: string
  dosage: string
  schedule: string
  startsOn: string
  endsOn?: string
}

export interface MedicineWeeklyLog {
  id: string
  weekStart: string
  medicineId: string
  notes: string
  adherence: 'full' | 'mostly' | 'missed'
}

export interface BodyLog {
  id: string
  date: string
  weightKg: number
  waistCm?: number
  hipsCm?: number
  chestCm?: number
}

export interface Transaction {
  id: string
  date: string
  amount: number
  currency: 'INR'
  description: string
  account: 'fold' | 'indmoney'
  rawCategory?: string
  categoryId: string
  investmentGoalId?: string
}

export interface FinanceCategory {
  id: string
  name: string
  kind: 'spend' | 'income' | 'transfer' | 'investment'
}

export interface Holding {
  id: string
  name: string
  assetClass:
    | 'stocks'
    | 'mutual_funds'
    | 'etfs'
    | 'reits'
    | 'gold'
    | 'smallcase'
    | 'bonds'
    | 'sips'
    | 'trading'
    | 'commodities'
    | 'global_stocks'
  value: number
  goalId?: string
}

export interface InvestmentGoal {
  id: string
  name: string
  target: number
}

export interface Budget {
  id: string
  timeframe: 'month' | 'quarter' | 'year'
  start: string
  end: string
  allocations: { categoryId: string; amount: number }[]
  approved: boolean
}

export interface CurriculumRow {
  id: string
  phase: 1 | 2 | 3 | 4
  week: number
  date: string
  task: string
  resourceUrl: string
  takeaway: string
  done: boolean
  programDay: number
}

export interface StudySession {
  id: string
  track: 'CAT' | 'GMAT'
  date: string
  minutes: number
  notes: string
}

export interface StudyMaterial {
  id: string
  track: 'CAT' | 'GMAT'
  title: string
  kind: 'syllabus' | 'book' | 'course' | 'notes'
}

export interface MockScore {
  id: string
  track: 'CAT' | 'GMAT'
  date: string
  score: number
  notes?: string
}

export interface Person {
  id: string
  circle: 'relationships' | 'family'
  name: string
  relation: string
  birthday?: string
  specialDays: { label: string; date: string }[]
}

export interface Brief {
  id: string
  kind: 'morning' | 'nightly'
  date: string
  generatedAt: string
  calendar: CalendarEvent[]
  urgent: { moduleId: ModuleId; text: string }[]
  topActions: ActionItem[]
  flags: string[]
  achieved?: string[]
  aiSummary?: string
  closingThought?: string
}

export interface NewsSource {
  outlet: string
  url: string
}

export interface NewsArticle {
  category: string
  headline: string
  dek: string
  body: string
  vibecheck: string
  sources: NewsSource[]
}

export interface NewsSnippet {
  headline: string
  dek: string
  url: string
  outlet: string
}

export interface NewsBulletinItem {
  title: string
  detail: string
  url?: string
  indiaCentric?: boolean
}

export interface NewsSection {
  id: string
  title: string
  kicker: string
  articles: NewsArticle[]
  snippets: NewsSnippet[]
  bulletin?: { title: string; items: NewsBulletinItem[] }
}

export interface DailyNewsEdition {
  kind: 'daily'
  edition_date: string
  edition_number: number
  editor_note: string
  sections: NewsSection[]
  ticker?: NewsBulletinItem[]
}

export interface WeeklyNarrative {
  headline: string
  body: string
  sources: NewsSource[]
  bookmarked?: boolean
  notes?: string
}

export interface WeeklyBulletinRow {
  title: string
  detail: string
  url?: string
}

export interface WeeklyNewsEdition {
  kind: 'weekly'
  edition_date: string
  week_start: string
  week_end: string
  edition_number: number
  editor_note: string
  sections: {
    id: string
    title: string
    format: 'narrative' | 'bulletin' | 'archives' | 'opinion'
    articles?: WeeklyNarrative[]
    rows?: WeeklyBulletinRow[]
    boxes?: { sector: string; startups: { name: string; url: string; note: string; indian: boolean }[] }[]
  }[]
}

export type NewsEdition = DailyNewsEdition | WeeklyNewsEdition

export interface Review {
  id: string
  cadence: 'monthly' | 'quarterly' | 'annual'
  periodStart: string
  periodEnd: string
  generatedAt: string
  summary: string
  perModule: { moduleId: ModuleId; moved: string; skipped: string; suggestions: string[] }[]
  financeAudit?: { categoryId: string; planned: number; actual: number; note: string }[]
  proposedAdjustments: Approval[]
}

export interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  text: string
  createdAt: string
  mode?: 'chat' | 'recalibration' | 'finance-insight' | 'meal-plan' | 'goal-intake'
}

export interface RecalibrationDraft {
  change: string
  replaces?: string
  duration?: string
  proposedCalendar: Omit<CalendarEvent, 'id' | 'confirmed'>[]
  proposedMilestoneEdits: { milestoneId: string; targetDate: string; reason: string }[]
}

export interface Anomaly {
  id: string
  createdAt: string
  moduleId: ModuleId
  text: string
}

export interface CustomFeed {
  id: string
  url: string
  topic: string
}

export interface LifeOSState {
  settings: Settings
  emailAccounts: EmailAccount[]
  connectors: ConnectorStatus[]
  customViews: CustomView[]
  calendar: CalendarEvent[]
  emails: EmailMeta[]
  tasks: Task[]
  goals: Goal[]
  milestones: Milestone[]
  actionItems: ActionItem[]
  approvals: Approval[]
  healthMetrics: HealthMetricRow[]
  healthGoals: HealthGoalRow[]
  food: FoodEntry[]
  mealPlans: MealPlan[]
  medicines: Medicine[]
  medicineLogs: MedicineWeeklyLog[]
  bodyLogs: BodyLog[]
  categories: FinanceCategory[]
  transactions: Transaction[]
  holdings: Holding[]
  investmentGoals: InvestmentGoal[]
  budgets: Budget[]
  balances: { source: 'fold' | 'indmoney'; name: string; amount: number }[]
  aiBuild: CurriculumRow[]
  studySessions: StudySession[]
  studyMaterials: StudyMaterial[]
  mockScores: MockScore[]
  people: Person[]
  briefs: Brief[]
  news: NewsEdition[]
  reviews: Review[]
  chat: ChatMessage[]
  anomalies: Anomaly[]
  customFeeds: CustomFeed[]
  customRefs: { id: string; url: string; note: string }[]
  lastFinancePull?: string
  lastHealthPull?: string
}
