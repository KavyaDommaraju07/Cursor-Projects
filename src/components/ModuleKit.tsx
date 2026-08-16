import { useState, type FormEvent, type ReactNode } from 'react'
import { useLifeOS } from '../store/LifeOSContext'
import type { ModuleId } from '../types'

export function GoalPanel({ moduleId }: { moduleId: ModuleId }) {
  const { state, startGoalIntake, answerGoalIntake } = useLifeOS()
  const [title, setTitle] = useState('')
  const goals = state.goals.filter((g) => g.moduleId === moduleId)
  const draft = goals.find((g) => g.status === 'draft')

  const onCreate = (e: FormEvent) => {
    e.preventDefault()
    if (!title.trim()) return
    startGoalIntake(moduleId, title.trim())
    setTitle('')
  }

  const onAnswers = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!draft) return
    const fd = new FormData(e.currentTarget)
    answerGoalIntake(draft.id, {
      have: String(fd.get('have') ?? ''),
      timeline: String(fd.get('timeline') ?? ''),
      constraints: String(fd.get('constraints') ?? ''),
      include: String(fd.get('include') ?? ''),
      resources: String(fd.get('resources') ?? ''),
    })
  }

  return (
    <div className="card">
      <h3>Goals → milestones → actions</h3>
      <p className="tiny">You set the goal. The app asks questions, then queues a plan for approval. Nothing auto-lands on the live list.</p>
      <form className="row" onSubmit={onCreate} style={{ marginBottom: 12 }}>
        <label className="field">
          New goal
          <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Name the goal yourself" />
        </label>
        <button className="btn" type="submit" style={{ alignSelf: 'end' }}>
          Start intake
        </button>
      </form>
      {draft && (
        <form className="grid" onSubmit={onAnswers}>
          <p className="tiny">Clarifying “{draft.title}”</p>
          <label className="field">
            What you already have
            <textarea name="have" />
          </label>
          <label className="field">
            Target date
            <input name="timeline" type="date" />
          </label>
          <label className="field">
            Constraints
            <textarea name="constraints" />
          </label>
          <label className="field">
            Must include
            <textarea name="include" />
          </label>
          <button className="btn" type="submit">
            Propose plan for approval
          </button>
        </form>
      )}
      <div className="list">
        {goals
          .filter((g) => g.status !== 'draft')
          .map((g) => {
            const ms = state.milestones.filter((m) => m.goalId === g.id)
            const acts = state.actionItems.filter((a) => a.goalId === g.id)
            const done = acts.filter((a) => a.status === 'done').length
            const pct = acts.length ? Math.round((done / acts.length) * 100) : 0
            return (
              <div key={g.id} className="item">
                <div>
                  <strong>{g.title}</strong>
                  <div className="tiny">
                    {g.status} · target {g.targetDate ?? '—'}
                  </div>
                  {ms.map((m) => (
                    <div key={m.id} className="tiny">
                      Milestone: {m.title} · {m.targetDate}
                    </div>
                  ))}
                  <div className="progress" style={{ marginTop: 8 }}>
                    <span style={{ width: `${pct}%` }} />
                  </div>
                </div>
                <span className="pill">{pct}%</span>
              </div>
            )
          })}
      </div>
    </div>
  )
}

export function Checklist({
  moduleId,
  viewId,
}: {
  moduleId: ModuleId
  viewId?: string
}) {
  const { state, completeTask, addTask } = useLifeOS()
  const [title, setTitle] = useState('')
  const items = state.tasks.filter(
    (t) => t.moduleId === moduleId && (!viewId || t.viewId === viewId),
  )
  return (
    <div className="card">
      <h3>Checklist</h3>
      <form
        className="row"
        onSubmit={(e) => {
          e.preventDefault()
          if (!title.trim()) return
          addTask({ moduleId, viewId, title: title.trim() })
          setTitle('')
        }}
      >
        <label className="field">
          Manual entry
          <input value={title} onChange={(e) => setTitle(e.target.value)} />
        </label>
        <button className="btn ghost" type="submit" style={{ alignSelf: 'end' }}>
          Add
        </button>
      </form>
      <div className="list">
        {items.map((t) => (
          <div key={t.id} className="item">
            <div>
              <strong>{t.title}</strong>
              <div className="tiny">
                {t.status}
                {t.due ? ` · due ${t.due}` : ''}
                {t.urgent ? ' · urgent' : ''}
              </div>
            </div>
            {t.status !== 'done' && (
              <button className="btn ghost" onClick={() => completeTask(t.id)}>
                Done
              </button>
            )}
          </div>
        ))}
        {!items.length && <p className="tiny">Nothing here yet.</p>}
      </div>
    </div>
  )
}

export function PageHeader({
  title,
  lede,
  actions,
}: {
  title: string
  lede: string
  actions?: ReactNode
}) {
  return (
    <div className="topbar">
      <div>
        <h1>{title}</h1>
        <p className="lede">{lede}</p>
      </div>
      <div className="row">{actions}</div>
    </div>
  )
}
