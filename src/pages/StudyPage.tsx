import { useState } from 'react'
import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { Checklist, GoalPanel, PageHeader } from '../components/ModuleKit'
import { useLifeOS } from '../store/LifeOSContext'
import { todayISO } from '../lib/dates'
import type { LifeOSState } from '../types'

type Track = 'CAT' | 'GMAT'

export function StudyPage() {
  const { state } = useLifeOS()
  const [track, setTrack] = useState<Track>('CAT')
  return (
    <>
      <PageHeader
        title="Study"
        lede="Named exam tracks. Each has sessions, materials, and mock-score trends. Built from the same goal intake as everything else."
      />
      <div className="tabs">
        <button className={track === 'CAT' ? 'on' : ''} onClick={() => setTrack('CAT')}>
          CAT
        </button>
        <button className={track === 'GMAT' ? 'on' : ''} onClick={() => setTrack('GMAT')}>
          GMAT
        </button>
      </div>
      <TrackPanel track={track} state={state} />
      <div className="grid cols-2" style={{ marginTop: 14 }}>
        <Checklist moduleId="study" />
        <GoalPanel moduleId="study" />
      </div>
    </>
  )
}

function TrackPanel({ track, state }: { track: Track; state: LifeOSState }) {
  const sessions = state.studySessions.filter((s) => s.track === track)
  const materials = state.studyMaterials.filter((s) => s.track === track)
  const mocks = state.mockScores.filter((s) => s.track === track)
  return (
    <div className="grid cols-3">
      <div className="card">
        <h3>Sessions</h3>
        <SessionForm track={track} />
        {sessions.map((s) => (
          <div key={s.id} className="item">
            <div>
              <strong>{s.date}</strong>
              <div className="tiny">{s.notes}</div>
            </div>
            <span className="tiny">{s.minutes}m</span>
          </div>
        ))}
      </div>
      <div className="card">
        <h3>Materials / syllabus</h3>
        {materials.map((m) => (
          <div key={m.id} className="item">
            <span>{m.title}</span>
            <span className="tiny">{m.kind}</span>
          </div>
        ))}
      </div>
      <div className="card">
        <h3>Mock scores</h3>
        <div style={{ height: 140 }}>
          <ResponsiveContainer>
            <LineChart data={mocks}>
              <XAxis dataKey="date" hide />
              <YAxis width={40} />
              <Tooltip />
              <Line dataKey="score" stroke="#3f5c4c" />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <MockForm track={track} />
      </div>
    </div>
  )
}

function SessionForm({ track }: { track: Track }) {
  const { addStudySession } = useLifeOS()
  return (
    <form
      className="grid"
      onSubmit={(e) => {
        e.preventDefault()
        const fd = new FormData(e.currentTarget)
        addStudySession({
          track,
          date: String(fd.get('date') || todayISO()),
          minutes: Number(fd.get('m')),
          notes: String(fd.get('n')),
        })
        e.currentTarget.reset()
      }}
    >
      <label className="field">
        Date
        <input name="date" type="date" />
      </label>
      <label className="field">
        Minutes
        <input name="m" type="number" />
      </label>
      <label className="field">
        Notes
        <input name="n" />
      </label>
      <button className="btn ghost" type="submit">
        Log session
      </button>
    </form>
  )
}

function MockForm({ track }: { track: Track }) {
  const { addMockScore } = useLifeOS()
  return (
    <form
      className="row"
      onSubmit={(e) => {
        e.preventDefault()
        const fd = new FormData(e.currentTarget)
        addMockScore({
          track,
          date: String(fd.get('date') || todayISO()),
          score: Number(fd.get('s')),
        })
        e.currentTarget.reset()
      }}
    >
      <label className="field">
        Date
        <input name="date" type="date" />
      </label>
      <label className="field">
        Score
        <input name="s" type="number" />
      </label>
      <button className="btn ghost" type="submit" style={{ alignSelf: 'end' }}>
        Log mock
      </button>
    </form>
  )
}
