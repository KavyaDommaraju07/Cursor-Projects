import { PageHeader } from '../components/ModuleKit'
import { useLifeOS } from '../store/LifeOSContext'

export function ReviewsPage() {
  const { state, runReview } = useLifeOS()
  return (
    <>
      <PageHeader
        title="Reviews"
        lede="Monthly, quarterly (with the finance budget audit), and annual. Suggestions re-enter the goal mechanism and the approval queue. Never auto-applied."
        actions={
          <>
            <button className="btn ghost" onClick={() => runReview('monthly')}>
              Run monthly
            </button>
            <button className="btn ghost" onClick={() => runReview('quarterly')}>
              Run quarterly
            </button>
            <button className="btn ghost" onClick={() => runReview('annual')}>
              Run annual
            </button>
          </>
        }
      />
      {state.reviews
        .slice()
        .reverse()
        .map((r) => (
          <article key={r.id} className="card" style={{ marginBottom: 14 }}>
            <div className="row" style={{ justifyContent: 'space-between' }}>
              <h2>
                {r.cadence} · {r.periodStart} → {r.periodEnd}
              </h2>
              <button className="btn ghost" onClick={() => download(r)}>
                Download
              </button>
            </div>
            <p>{r.summary}</p>
            {r.perModule.map((m) => (
              <div key={m.moduleId} className="item">
                <div>
                  <strong>{m.moduleId}</strong>
                  <div className="tiny">Moved: {m.moved}</div>
                  <div className="tiny">Skipped: {m.skipped}</div>
                  <div className="tiny">Suggestions: {m.suggestions.join(' ')}</div>
                </div>
              </div>
            ))}
            {r.financeAudit && (
              <div>
                <h3>Finance audit (part of this review)</h3>
                {r.financeAudit.map((f) => (
                  <div key={f.categoryId} className="tiny">
                    {f.categoryId}: planned {f.planned} / actual {f.actual} — {f.note}
                  </div>
                ))}
              </div>
            )}
          </article>
        ))}
    </>
  )
}

function download(r: unknown) {
  const blob = new Blob([JSON.stringify(r, null, 2)], { type: 'application/json' })
  const a = document.createElement('a')
  a.href = URL.createObjectURL(blob)
  a.download = 'lifeos-review.json'
  a.click()
}
