import { useState } from 'react'
import { PageHeader } from '../components/ModuleKit'
import { useLifeOS } from '../store/LifeOSContext'

export function ApprovalsPage() {
  const { state, decideApproval } = useLifeOS()
  const [edit, setEdit] = useState<Record<string, string>>({})
  return (
    <>
      <PageHeader
        title="Approvals"
        lede="Hard rule: nothing outside this app auto-executes. Calendar writes, mail drafts, milestone shifts, meal plans, budget caps, recalibration — all wait here."
      />
      {state.approvals
        .slice()
        .reverse()
        .map((a) => (
          <div key={a.id} className="card" style={{ marginBottom: 12 }}>
            <div className="item">
              <div>
                <span className="pill">{a.kind}</span>
                <h3>{a.title}</h3>
                <p>{a.summary}</p>
                <pre className="tiny" style={{ whiteSpace: 'pre-wrap' }}>
                  {JSON.stringify(a.payload, null, 2)}
                </pre>
                <div className="tiny">Status: {a.status}</div>
              </div>
            </div>
            {a.status === 'pending' && (
              <div className="row">
                <label className="field">
                  Edit summary
                  <input
                    value={edit[a.id] ?? a.summary}
                    onChange={(e) => setEdit({ ...edit, [a.id]: e.target.value })}
                  />
                </label>
                <button className="btn" onClick={() => decideApproval(a.id, 'approved')}>
                  Approve
                </button>
                <button className="btn ghost" onClick={() => decideApproval(a.id, 'edited', edit[a.id])}>
                  Save edit + approve
                </button>
                <button className="btn warn" onClick={() => decideApproval(a.id, 'rejected')}>
                  Reject
                </button>
              </div>
            )}
          </div>
        ))}
    </>
  )
}
