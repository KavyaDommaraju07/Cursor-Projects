import { useState } from 'react'
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { GoalPanel, PageHeader } from '../components/ModuleKit'
import { useLifeOS } from '../store/LifeOSContext'
import { inr } from '../lib/dates'
import { spendByCategory } from '../lib/finance'
import { replyTo } from '../lib/assistant'

export function FinancePage() {
  const { state, addCategory, chat } = useLifeOS()
  const [q, setQ] = useState('')
  const [insight, setInsight] = useState('')
  const budget = state.budgets[0]
  const actual = budget ? spendByCategory(state.transactions, budget.start, budget.end) : {}
  const chart = (budget?.allocations ?? []).map((a) => ({
    name: state.categories.find((c) => c.id === a.categoryId)?.name ?? a.categoryId,
    planned: a.amount,
    actual: actual[a.categoryId] ?? 0,
  }))
  const netWorth =
    state.balances.reduce((s, b) => s + b.amount, 0) + state.holdings.reduce((s, h) => s + h.value, 0)

  return (
    <>
      <PageHeader
        title="Finance"
        lede="Self-contained. Fold MCP + INDmoney at 10 PM. No external spreadsheet. Categories are this app’s taxonomy."
      />
      <div className="grid cols-3">
        <div className="card">
          <h3>Balances</h3>
          {state.balances.map((b) => (
            <div key={b.name} className="item">
              <span>{b.name}</span>
              <strong>{inr(b.amount)}</strong>
            </div>
          ))}
          <p className="tiny">Holdings + cash {inr(netWorth)}. Last pull {state.lastFinancePull ?? '—'}</p>
        </div>
        <div className="card">
          <h3>Investments by goal</h3>
          {state.investmentGoals.map((g) => {
            const v = state.holdings.filter((h) => h.goalId === g.id).reduce((s, h) => s + h.value, 0)
            const pct = Math.round((v / g.target) * 100)
            return (
              <div key={g.id}>
                <div className="item">
                  <span>{g.name}</span>
                  <span className="tiny">{inr(v)} / {inr(g.target)}</span>
                </div>
                <div className="progress">
                  <span style={{ width: `${Math.min(pct, 100)}%` }} />
                </div>
              </div>
            )
          })}
          <p className="tiny">Asset classes: {state.holdings.map((h) => h.assetClass).join(', ')}</p>
        </div>
        <div className="card">
          <h3>Holdings</h3>
          {state.holdings.map((h) => (
            <div key={h.id} className="item">
              <span>{h.name}</span>
              <span className="tiny">{inr(h.value)}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="card" style={{ marginTop: 14 }}>
        <h3>Budget vs actual · Q3 2026</h3>
        <div style={{ height: 240 }}>
          <ResponsiveContainer>
            <BarChart data={chart}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="planned" fill="#c4a574" />
              <Bar dataKey="actual" fill="#3f5c4c" />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <p className="tiny">Quarter-end audit proposes next-quarter caps into Approvals. Never auto-applied.</p>
      </div>
      <div className="card" style={{ marginTop: 14 }}>
        <h3>AI insight</h3>
        <form
          className="row"
          onSubmit={(e) => {
            e.preventDefault()
            const { message } = replyTo(state, q, 'finance-insight')
            setInsight(message.text)
            chat(q, 'finance-insight')
            setQ('')
          }}
        >
          <label className="field">
            Ask
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="why did I overspend this quarter" />
          </label>
          <button className="btn" type="submit" style={{ alignSelf: 'end' }}>
            Generate
          </button>
        </form>
        {insight && <p className="bubble" style={{ marginTop: 12, whiteSpace: 'pre-wrap' }}>{insight}</p>}
      </div>
      <div className="card" style={{ marginTop: 14 }}>
        <h3>Categories (editable)</h3>
        <div className="row">
          {state.categories.map((c) => (
            <span key={c.id} className="pill">{c.name}</span>
          ))}
        </div>
        <form
          className="row"
          style={{ marginTop: 10 }}
          onSubmit={(e) => {
            e.preventDefault()
            const fd = new FormData(e.currentTarget)
            addCategory(String(fd.get('n')))
            e.currentTarget.reset()
          }}
        >
          <label className="field">Add category<input name="n" /></label>
          <button className="btn ghost" type="submit" style={{ alignSelf: 'end' }}>Add</button>
        </form>
        <h3 style={{ marginTop: 16 }}>Recent transactions</h3>
        {state.transactions.slice().reverse().map((t) => (
          <div key={t.id} className="item">
            <div>
              <strong>{t.description}</strong>
              <div className="tiny">{t.date} · {t.account} · {t.categoryId}</div>
            </div>
            <span>{inr(t.amount)}</span>
          </div>
        ))}
      </div>
      <div style={{ marginTop: 14 }}>
        <GoalPanel moduleId="finance" />
      </div>
    </>
  )
}
