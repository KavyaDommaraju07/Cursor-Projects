import { useMemo, useState } from 'react'
import { Checklist, GoalPanel, PageHeader } from '../components/ModuleKit'
import { useLifeOS } from '../store/LifeOSContext'
import { progressFor } from '../lib/curriculum'

export function LearnPage() {
  const { state, toggleAiBuild } = useLifeOS()
  const [phase, setPhase] = useState<1 | 2 | 3 | 4 | 0>(0)
  const [limit, setLimit] = useState(28)
  const overall = progressFor(state.aiBuild)
  const weeks = useMemo(() => {
    const map = new Map<number, ReturnType<typeof progressFor>>()
    for (let w = 1; w <= 21; w++) map.set(w, progressFor(state.aiBuild, (r) => r.week === w))
    return map
  }, [state.aiBuild])
  const rows = state.aiBuild.filter((r) => (phase === 0 ? true : r.phase === phase))

  return (
    <>
      <PageHeader
        title="Learn"
        lede="Two programs in parallel, never merged. Track 1 is seeded from the AI Builder sheet (one-time). You check work off here — the sheet is not a live sync target. Track 2 waits on your own outline."
      />
      <div className="card">
        <h2>Track 1 — AI Build</h2>
        <p className="tiny">4 phases · 21 weeks · 147 days · start 4 August 2026 · through 28 December 2026</p>
        <div className="ring-row">
          <Ring label="Program" p={overall.pct} />
          {([1, 2, 3, 4] as const).map((ph) => {
            const pr = progressFor(state.aiBuild, (r) => r.phase === ph)
            return <Ring key={ph} label={`Phase ${ph}`} p={pr.pct} />
          })}
        </div>
        <div className="tabs" style={{ marginTop: 14 }}>
          <button className={phase === 0 ? 'on' : ''} onClick={() => setPhase(0)}>All</button>
          <button className={phase === 1 ? 'on' : ''} onClick={() => setPhase(1)}>Foundations 1–4</button>
          <button className={phase === 2 ? 'on' : ''} onClick={() => setPhase(2)}>Tool fluency 5–8</button>
          <button className={phase === 3 ? 'on' : ''} onClick={() => setPhase(3)}>Agents 9–14</button>
          <button className={phase === 4 ? 'on' : ''} onClick={() => setPhase(4)}>Capstones 15–21</button>
        </div>
        <p className="tiny">Weekly rings: { [...weeks.entries()].slice(0, 8).map(([w, p]) => `W${w} ${p.pct}%`).join(' · ') } …</p>
        <div className="list">
          {rows.slice(0, limit).map((r) => (
            <label key={r.id} className="item">
              <div>
                <strong>Day {r.programDay} · {r.date}</strong>
                <div>{r.task}</div>
                <div className="tiny">Takeaway: {r.takeaway}</div>
                <a className="tiny" href={r.resourceUrl} target="_blank" rel="noreferrer">
                  Resource
                </a>
              </div>
              <input type="checkbox" checked={r.done} onChange={() => toggleAiBuild(r.id)} />
            </label>
          ))}
        </div>
        <p className="tiny">
          Showing {Math.min(limit, rows.length)} of {rows.length} rows in this filter.
        </p>
        {limit < rows.length && (
          <button className="btn ghost" onClick={() => setLimit(rows.length)}>
            Show all {rows.length} days
          </button>
        )}
      </div>
      <div className="grid cols-2" style={{ marginTop: 14 }}>
        <div className="card">
          <h2>Track 2 — AI Economy</h2>
          <p>Knowledge program. You supply the goal and curriculum outline via the same intake flow — the app will not invent it.</p>
          <GoalPanel moduleId="learn" />
        </div>
        <Checklist moduleId="learn" />
      </div>
    </>
  )
}

function Ring({ label, p }: { label: string; p: number }) {
  return (
    <div>
      <div className="ring" style={{ ['--p' as string]: p }}>
        <span>{p}%</span>
      </div>
      <div className="tiny" style={{ textAlign: 'center', marginTop: 6 }}>{label}</div>
    </div>
  )
}
