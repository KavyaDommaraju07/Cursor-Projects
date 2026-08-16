import { useState } from 'react'
import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { GoalPanel, PageHeader } from '../components/ModuleKit'
import { useLifeOS } from '../store/LifeOSContext'
import { correlateSleepSteps, resolveDailyMetrics, seriesFor } from '../lib/health'
import { todayISO, weekStartMonday } from '../lib/dates'

export function HealthPage() {
  const { state, addBodyLog, addMedicine, addMedicineLog, proposeMealPlan } = useLifeOS()
  const resolved = resolveDailyMetrics(state.healthMetrics)
  const steps = seriesFor(state.healthMetrics, 'steps')
  const sleep = seriesFor(state.healthMetrics, 'sleep_hours')
  const corr = correlateSleepSteps(state.healthMetrics)

  return (
    <>
      <PageHeader
        title="Health"
        lede="Biometrics from the Health OS sheet — Metrics and Goals tabs only, highest source wins on conflicts. Food, meds, weight live here now, not in that sheet’s Nutrition/Medicines tabs."
      />
      <div className="grid cols-2">
        <div className="card">
          <h3>Steps (resolved)</h3>
          <Chart data={steps} />
          <p className="tiny">{corr}</p>
        </div>
        <div className="card">
          <h3>Sleep hours</h3>
          <Chart data={sleep} />
          <p className="tiny">Last pull {state.lastHealthPull ?? '—'}. Nightly 10 PM refresh is independent of the sheet’s own pipeline.</p>
        </div>
      </div>
      <div className="grid cols-2" style={{ marginTop: 14 }}>
        <FoodBox />
        <div className="card">
          <h3>Meal plan (on demand)</h3>
          <p className="tiny">Asks preferences, uses food-journal history and active health goals. Lands in Approvals.</p>
          <form
            onSubmit={(e) => {
              e.preventDefault()
              const fd = new FormData(e.currentTarget)
              proposeMealPlan(String(fd.get('p') ?? ''))
              e.currentTarget.reset()
            }}
          >
            <label className="field">
              Preferences / constraints
              <textarea name="p" placeholder="Vegetarian weeknights, 140g protein…" />
            </label>
            <button className="btn" type="submit" style={{ marginTop: 8 }}>
              Draft plan for review
            </button>
          </form>
        </div>
      </div>
      <div className="grid cols-2" style={{ marginTop: 14 }}>
        <div className="card">
          <h3>Medicine log (weekly)</h3>
          <form
            className="grid"
            onSubmit={(e) => {
              e.preventDefault()
              const fd = new FormData(e.currentTarget)
              addMedicine({
                name: String(fd.get('name')),
                dosage: String(fd.get('dosage')),
                schedule: String(fd.get('schedule')),
                startsOn: String(fd.get('startsOn') || todayISO()),
                endsOn: String(fd.get('endsOn') || '') || undefined,
              })
              e.currentTarget.reset()
            }}
          >
            <div className="row">
              <label className="field">Name<input name="name" required /></label>
              <label className="field">Dosage<input name="dosage" /></label>
            </div>
            <label className="field">Schedule<input name="schedule" /></label>
            <div className="row">
              <label className="field">Starts<input name="startsOn" type="date" /></label>
              <label className="field">Ends<input name="endsOn" type="date" /></label>
            </div>
            <button className="btn ghost" type="submit">Save medicine</button>
          </form>
          {state.medicines.map((m) => (
            <div key={m.id} className="item">
              <div>
                <strong>{m.name}</strong>
                <div className="tiny">{m.dosage} · {m.schedule}</div>
              </div>
            </div>
          ))}
          <form
            className="row"
            onSubmit={(e) => {
              e.preventDefault()
              const fd = new FormData(e.currentTarget)
              addMedicineLog({
                weekStart: String(fd.get('week') || weekStartMonday(todayISO())),
                medicineId: String(fd.get('mid')),
                notes: String(fd.get('notes')),
                adherence: String(fd.get('adh')) as 'full' | 'mostly' | 'missed',
              })
            }}
          >
            <label className="field">
              Weekly log
              <select name="mid">
                {state.medicines.map((m) => (
                  <option key={m.id} value={m.id}>{m.name}</option>
                ))}
              </select>
            </label>
            <label className="field">Week start<input name="week" type="date" /></label>
            <label className="field">
              Adherence
              <select name="adh">
                <option value="full">full</option>
                <option value="mostly">mostly</option>
                <option value="missed">missed</option>
              </select>
            </label>
            <label className="field">Notes<input name="notes" /></label>
            <button className="btn ghost" type="submit" style={{ alignSelf: 'end' }}>Log week</button>
          </form>
        </div>
        <div className="card">
          <h3>Weight & measurements</h3>
          <Chart data={state.bodyLogs.map((b) => ({ date: b.date, value: b.weightKg }))} />
          <form
            className="row"
            onSubmit={(e) => {
              e.preventDefault()
              const fd = new FormData(e.currentTarget)
              addBodyLog({
                date: String(fd.get('date') || todayISO()),
                weightKg: Number(fd.get('w')),
                waistCm: Number(fd.get('waist')) || undefined,
              })
            }}
          >
            <label className="field">Date<input name="date" type="date" /></label>
            <label className="field">Weight kg<input name="w" type="number" step="0.1" /></label>
            <label className="field">Waist cm<input name="waist" type="number" step="0.1" /></label>
            <button className="btn ghost" type="submit" style={{ alignSelf: 'end' }}>Log</button>
          </form>
        </div>
      </div>
      <div style={{ marginTop: 14 }}>
        <GoalPanel moduleId="health" />
      </div>
      <p className="tiny">Resolved metric rows in memory: {resolved.length} (conflicts collapsed to max).</p>
    </>
  )
}

function FoodBox() {
  const { state, addFood } = useLifeOS()
  const [text, setText] = useState('')
  return (
    <div className="card">
      <h3>Food journal</h3>
      <p className="tiny">Free text + numbers you already calculated in Gabit / HealthifyMe. No nutrition database.</p>
      <form
        className="grid"
        onSubmit={(e) => {
          e.preventDefault()
          const fd = new FormData(e.currentTarget)
          addFood({
            date: String(fd.get('date') || todayISO()),
            text,
            calories: Number(fd.get('cal')),
            protein: Number(fd.get('pro')),
            fibre: Number(fd.get('fib')),
          })
          setText('')
          e.currentTarget.reset()
        }}
      >
        <label className="field">Date<input name="date" type="date" defaultValue={todayISO()} /></label>
        <label className="field">What you ate<textarea value={text} onChange={(e) => setText(e.target.value)} /></label>
        <div className="row">
          <label className="field">kcal<input name="cal" type="number" /></label>
          <label className="field">protein g<input name="pro" type="number" /></label>
          <label className="field">fibre g<input name="fib" type="number" /></label>
        </div>
        <button className="btn" type="submit">Log meal day</button>
      </form>
      {state.food.slice().reverse().map((f) => (
        <div key={f.id} className="item">
          <div>
            <strong>{f.date}</strong>
            <div className="tiny">{f.text}</div>
          </div>
          <span className="tiny">{f.calories} kcal · {f.protein}p · {f.fibre}f</span>
        </div>
      ))}
    </div>
  )
}

function Chart({ data }: { data: { date: string; value: number }[] }) {
  if (!data.length) return <p className="tiny">No series yet.</p>
  return (
    <div style={{ height: 180 }}>
      <ResponsiveContainer>
        <LineChart data={data}>
          <XAxis dataKey="date" hide />
          <YAxis width={36} />
          <Tooltip />
          <Line type="monotone" dataKey="value" stroke="#3f5c4c" dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
