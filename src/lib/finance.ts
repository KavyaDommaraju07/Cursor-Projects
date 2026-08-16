import type { FinanceCategory, Transaction } from '../types'

export const DEFAULT_CATEGORIES: FinanceCategory[] = [
  { id: 'housing', name: 'Housing', kind: 'spend' },
  { id: 'groceries', name: 'Groceries', kind: 'spend' },
  { id: 'dining', name: 'Dining out', kind: 'spend' },
  { id: 'transport', name: 'Transport', kind: 'spend' },
  { id: 'health', name: 'Health', kind: 'spend' },
  { id: 'shopping', name: 'Shopping', kind: 'spend' },
  { id: 'subscriptions', name: 'Subscriptions', kind: 'spend' },
  { id: 'travel', name: 'Travel', kind: 'spend' },
  { id: 'education', name: 'Education', kind: 'spend' },
  { id: 'care', name: 'Personal care', kind: 'spend' },
  { id: 'gifts', name: 'Gifts', kind: 'spend' },
  { id: 'family', name: 'Family', kind: 'spend' },
  { id: 'entertainment', name: 'Entertainment', kind: 'spend' },
  { id: 'utilities', name: 'Utilities', kind: 'spend' },
  { id: 'insurance', name: 'Insurance', kind: 'spend' },
  { id: 'investments', name: 'Investments', kind: 'investment' },
  { id: 'taxes', name: 'Taxes', kind: 'spend' },
  { id: 'income', name: 'Income', kind: 'income' },
  { id: 'misc', name: 'Misc', kind: 'spend' },
]

const RULES: { pattern: RegExp; categoryId: string }[] = [
  { pattern: /rent|society|maintenance|broker/i, categoryId: 'housing' },
  { pattern: /bigbasket|blinkit|zepto|dmart|grocery|kirana/i, categoryId: 'groceries' },
  { pattern: /swiggy|zomato|starbucks|cafe|restaurant|dining/i, categoryId: 'dining' },
  { pattern: /uber|ola|metro|irctc|petrol|fuel|fastag/i, categoryId: 'transport' },
  { pattern: /pharmeasy|1mg|apollo|clinic|lab|gabit|healthify/i, categoryId: 'health' },
  { pattern: /amazon|myntra|ajio|ikea|nykaa/i, categoryId: 'shopping' },
  { pattern: /netflix|spotify|notion|cursor|openai|icloud|google one/i, categoryId: 'subscriptions' },
  { pattern: /makemytrip|airbnb|indigo|air india|hotel/i, categoryId: 'travel' },
  { pattern: /unacademy|ims|time |gmat|cat mock|coursera/i, categoryId: 'education' },
  { pattern: /salon|spa|cult\.fit/i, categoryId: 'care' },
  { pattern: /gift|flower|e-card/i, categoryId: 'gifts' },
  { pattern: /parents|sister|family/i, categoryId: 'family' },
  { pattern: /bookmyshow|pvr|concert/i, categoryId: 'entertainment' },
  { pattern: /bescom|bwssb|airtel|jio|wifi|electric/i, categoryId: 'utilities' },
  { pattern: /insurance|policybazaar|lic /i, categoryId: 'insurance' },
  { pattern: /groww|zerodha|sip|smallcase|indmoney|fold/i, categoryId: 'investments' },
  { pattern: /salary|freelance|invoice|payout/i, categoryId: 'income' },
]

export function categorizeTransaction(
  description: string,
  rawCategory?: string,
  categories: FinanceCategory[] = DEFAULT_CATEGORIES,
): string {
  const ids = new Set(categories.map((c) => c.id))
  for (const rule of RULES) {
    if (rule.pattern.test(description) && ids.has(rule.categoryId)) return rule.categoryId
  }
  if (rawCategory) {
    const hit = categories.find(
      (c) =>
        c.name.toLowerCase() === rawCategory.toLowerCase() || c.id === rawCategory.toLowerCase(),
    )
    if (hit) return hit.id
  }
  return ids.has('misc') ? 'misc' : categories[0]?.id ?? 'misc'
}

export function spendByCategory(
  txns: Transaction[],
  start: string,
  end: string,
): Record<string, number> {
  const out: Record<string, number> = {}
  for (const t of txns) {
    if (t.date < start || t.date > end) continue
    if (t.amount >= 0) continue
    out[t.categoryId] = (out[t.categoryId] ?? 0) + Math.abs(t.amount)
  }
  return out
}

export function monthlySplit(amount: number, months: number): number {
  if (months <= 0) return 0
  return Math.round(amount / months)
}
