import { useState } from 'react'
import { Checklist, GoalPanel, PageHeader } from '../components/ModuleKit'
import { useLifeOS } from '../store/LifeOSContext'
import type { WorkViewId } from '../types'

const VIEWS: { id: WorkViewId; label: string; note: string }[] = [
  { id: 'nineToFive', label: '9-to-5', note: 'Day job, personal tracking only.' },
  { id: 'freelancing', label: 'Freelancing', note: 'Clients and invoices you own.' },
  { id: 'business', label: 'Business', note: 'Your personal log of time and tasks into Hexa — not Hexa’s OS. No Hexa systems are read or written.' },
  { id: 'sideHustles', label: 'Side hustles', note: 'Everything else that pays or might.' },
]

export function WorkPage() {
  const { state, addCustomView } = useLifeOS()
  const [view, setView] = useState<WorkViewId>('nineToFive')
  const [custom, setCustom] = useState('')
  const extras = state.customViews.filter((v) => v.parentViewId === view)
  const active = VIEWS.find((v) => v.id === view)!

  return (
    <>
      <PageHeader title="Work" lede={active.note} />
      <div className="tabs">
        {VIEWS.map((v) => (
          <button key={v.id} className={view === v.id ? 'on' : ''} onClick={() => setView(v.id)}>
            {v.label}
          </button>
        ))}
      </div>
      <form
        className="row"
        style={{ marginBottom: 14 }}
        onSubmit={(e) => {
          e.preventDefault()
          if (!custom.trim()) return
          addCustomView({ parentViewId: view, name: custom.trim(), groupBy: 'project' })
          setCustom('')
        }}
      >
        <label className="field">
          Custom view inside {active.label}
          <input value={custom} onChange={(e) => setCustom(e.target.value)} placeholder="By client, project, status…" />
        </label>
        <button className="btn ghost" type="submit" style={{ alignSelf: 'end' }}>
          Add view
        </button>
      </form>
      {extras.length > 0 && (
        <p className="tiny">Custom views: {extras.map((e) => e.name).join(' · ')}</p>
      )}
      <div className="grid cols-2">
        <Checklist moduleId="work" viewId={view} />
        <GoalPanel moduleId="work" />
      </div>
    </>
  )
}
