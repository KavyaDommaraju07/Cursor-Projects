import { Checklist, GoalPanel, PageHeader } from '../components/ModuleKit'
import { useLifeOS } from '../store/LifeOSContext'
import type { ModuleId, Person } from '../types'

export function PassionsPage() {
  return (
    <>
      <PageHeader
        title="Passions & hobbies"
        lede="Digital art, writing, creative side-projects, travel — tracked the same goal / milestone / checklist way as everything else."
      />
      <div className="grid cols-2">
        <Checklist moduleId="passions" />
        <GoalPanel moduleId="passions" />
      </div>
    </>
  )
}

export function AdhocPage() {
  return (
    <>
      <PageHeader title="Adhoc & admin" lede="Errands and anything that does not belong to a specific life area." />
      <div className="grid cols-2">
        <Checklist moduleId="adhoc" />
        <GoalPanel moduleId="adhoc" />
      </div>
    </>
  )
}

export function RelationshipsPage() {
  return <PeopleModule circle="relationships" title="Relationships" />
}

export function FamilyPage() {
  return <PeopleModule circle="family" title="Family" />
}

function PeopleModule({
  circle,
  title,
}: {
  circle: Person['circle']
  title: string
}) {
  const { state, addPerson } = useLifeOS()
  const moduleId: ModuleId = circle === 'family' ? 'family' : 'relationships'
  const people = state.people.filter((p) => p.circle === circle)
  return (
    <>
      <PageHeader
        title={title}
        lede="Reminders only — this module never drafts or sends anything on your behalf. Birthdays and special days surface in the morning brief and chat."
      />
      <div className="grid cols-2">
        <div className="card">
          <h3>People</h3>
          {people.map((p) => (
            <div key={p.id} className="item">
              <div>
                <strong>{p.name}</strong>
                <div className="tiny">
                  {p.relation}
                  {p.birthday ? ` · birthday ${p.birthday}` : ''}
                </div>
                {p.specialDays.map((s) => (
                  <div key={s.label} className="tiny">
                    {s.label}: {s.date}
                  </div>
                ))}
              </div>
              <span className="pill">reminder only</span>
            </div>
          ))}
          <form
            className="grid"
            onSubmit={(e) => {
              e.preventDefault()
              const fd = new FormData(e.currentTarget)
              addPerson({
                circle,
                name: String(fd.get('name')),
                relation: String(fd.get('rel')),
                birthday: String(fd.get('bday') || '') || undefined,
                specialDays: [],
              })
              e.currentTarget.reset()
            }}
          >
            <label className="field">
              Name
              <input name="name" required />
            </label>
            <label className="field">
              Relation
              <input name="rel" />
            </label>
            <label className="field">
              Birthday
              <input name="bday" type="date" />
            </label>
            <button className="btn ghost" type="submit">
              Add person
            </button>
          </form>
        </div>
        <div>
          <Checklist moduleId={moduleId} />
          <div style={{ height: 14 }} />
          <GoalPanel moduleId={moduleId} />
        </div>
      </div>
    </>
  )
}
