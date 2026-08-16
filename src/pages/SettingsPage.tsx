import { PageHeader } from '../components/ModuleKit'
import { useLifeOS } from '../store/LifeOSContext'
import type { ModuleId } from '../types'

const MODULES: ModuleId[] = [
  'work',
  'health',
  'finance',
  'learn',
  'study',
  'passions',
  'relationships',
  'family',
  'adhoc',
]

export function SettingsPage() {
  const { state, updateSettings, mapEmail, runTenPmPull, resetDemo } = useLifeOS()
  return (
    <>
      <PageHeader
        title="Settings"
        lede="Cadences, connectors, and email → module mapping. Default for every mailbox is read-only. Writes still go through Approvals."
      />
      <div className="card">
        <h3>Rhythm</h3>
        <div className="row">
          <label className="field">
            Morning brief
            <input
              type="time"
              value={state.settings.morningBriefTime}
              onChange={(e) => updateSettings({ morningBriefTime: e.target.value })}
            />
          </label>
          <label className="field">
            Nightly brief
            <input
              type="time"
              value={state.settings.nightlyBriefTime}
              onChange={(e) => updateSettings({ nightlyBriefTime: e.target.value })}
            />
          </label>
          <label className="field">
            Data pull
            <input
              type="time"
              value={state.settings.dataPullTime}
              onChange={(e) => updateSettings({ dataPullTime: e.target.value })}
            />
          </label>
          <label className="field">
            Daily news
            <input
              type="time"
              value={state.settings.dailyNewsTime}
              onChange={(e) => updateSettings({ dailyNewsTime: e.target.value })}
            />
          </label>
        </div>
        <button className="btn" style={{ marginTop: 12 }} onClick={() => runTenPmPull()}>
          Run 10 PM finance + health pull now
        </button>
      </div>
      <div className="card" style={{ marginTop: 14 }}>
        <h3>Connectors</h3>
        {state.connectors.map((c) => (
          <div key={c.id} className="item">
            <div>
              <strong>{c.name}</strong>
              <div className="tiny">
                {c.status} · {c.note}
              </div>
            </div>
            <span className="pill">{c.readOnly ? 'read-only' : 'writes gated'}</span>
          </div>
        ))}
      </div>
      <div className="card" style={{ marginTop: 14 }}>
        <h3>Email accounts (up to 10)</h3>
        {state.emailAccounts.map((a) => (
          <div key={a.id} style={{ marginBottom: 12 }}>
            <strong>{a.label}</strong> <span className="tiny">{a.address}</span>
            <div className="row" style={{ marginTop: 8 }}>
              {MODULES.map((m) => {
                const on = a.mappedModuleIds.includes(m)
                return (
                  <button
                    key={m}
                    className={`btn ${on ? '' : 'ghost'}`}
                    onClick={() => {
                      const next = on
                        ? a.mappedModuleIds.filter((x) => x !== m)
                        : [...a.mappedModuleIds, m]
                      mapEmail(a.id, next)
                    }}
                  >
                    {m}
                  </button>
                )
              })}
            </div>
          </div>
        ))}
        <p className="tiny">Slots remaining: {10 - state.emailAccounts.length}. Each additional account authenticates independently via OAuth when live credentials exist.</p>
      </div>
      <button className="btn warn" onClick={() => resetDemo()}>
        Reset demo data
      </button>
    </>
  )
}
