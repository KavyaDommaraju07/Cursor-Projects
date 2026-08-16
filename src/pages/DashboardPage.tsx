import { Link } from 'react-router-dom'
import { useLifeOS } from '../store/LifeOSContext'
import { PageHeader } from '../components/ModuleKit'
import { longDate, todayISO } from '../lib/dates'

export function DashboardPage() {
  const { state, generateMorning, generateNightly, completeAction } = useLifeOS()
  const today = todayISO()
  const morning = [...state.briefs].reverse().find((b) => b.kind === 'morning' && b.date === today)
  const nightly = [...state.briefs].reverse().find((b) => b.kind === 'nightly' && b.date === today)
  const cal = state.calendar.filter((c) => c.start.startsWith(today) && c.confirmed)
  const monthReview = state.reviews.find((r) => r.cadence === 'monthly')

  return (
    <>
      <PageHeader
        title="Today"
        lede={`${longDate(today)}. Personal life only — not Hexa’s operating system. Knowledge still lives in Obsidian, Notion, and GoodNotes.`}
        actions={
          <>
            <button className="btn" onClick={() => generateMorning()}>
              Generate morning brief
            </button>
            <button className="btn ghost" onClick={() => generateNightly()}>
              Generate nightly brief
            </button>
          </>
        }
      />
      {monthReview && today.endsWith('-01') && (
        <p className="card tiny">
          First brief of the month — <Link to="/reviews">July’s monthly review</Link> is waiting in Reviews.
        </p>
      )}
      {!today.endsWith('-01') && monthReview && (
        <p className="tiny" style={{ marginTop: -8 }}>
          Latest archived review:{' '}
          <Link to="/reviews">
            {monthReview.cadence} {monthReview.periodStart}
          </Link>
        </p>
      )}

      <div className="grid cols-2">
        <section className="card">
          <h2>Morning brief</h2>
          <p className="tiny">Default {state.settings.morningBriefTime} IST · pulls calendar, mapped mail, goal actions, overnight flags.</p>
          {!morning && <p className="muted">Not generated yet for today.</p>}
          {morning && (
            <>
              <h3>Calendar</h3>
              {morning.calendar.map((c) => (
                <div key={c.id} className="item">
                  <span>{c.title}</span>
                  <span className="tiny">{c.start.slice(11, 16)}</span>
                </div>
              ))}
              <h3>Urgent / due</h3>
              {morning.urgent.map((u, i) => (
                <div key={i} className="tiny">
                  {u.moduleId}: {u.text}
                </div>
              ))}
              <h3>Top actions</h3>
              {morning.topActions.map((a) => (
                <div key={a.id} className="item">
                  <span>{a.title}</span>
                  {a.status !== 'done' && (
                    <button className="btn ghost" onClick={() => completeAction(a.id)}>
                      Mark done
                    </button>
                  )}
                </div>
              ))}
              <h3>Overnight flags</h3>
              {morning.flags.map((f) => (
                <p key={f} className="tiny">
                  {f}
                </p>
              ))}
            </>
          )}
        </section>
        <section className="card">
          <h2>Nightly brief</h2>
          <p className="tiny">Default {state.settings.nightlyBriefTime} IST · ahead of the 10 PM finance/health pull.</p>
          {!nightly && <p className="muted">Not generated yet. Close the day when you are ready.</p>}
          {nightly && (
            <>
              <h3>Achieved</h3>
              {(nightly.achieved ?? []).map((a) => (
                <div key={a} className="tiny">
                  {a}
                </div>
              ))}
              <h3>AI close</h3>
              <p>{nightly.aiSummary}</p>
              <ClosingBox id={nightly.id} value={nightly.closingThought ?? ''} />
            </>
          )}
        </section>
      </div>

      <div className="grid cols-3" style={{ marginTop: 14 }}>
        <section className="card">
          <h3>Today’s calendar</h3>
          {cal.map((c) => (
            <div key={c.id} className="item">
              <span>{c.title}</span>
              <span className="tiny">{c.start.slice(11, 16)}</span>
            </div>
          ))}
        </section>
        <section className="card">
          <h3>News</h3>
          <p className="tiny">In-app only. No email delivery.</p>
          <Link to="/news">Open daily + weekly archive</Link>
        </section>
        <section className="card">
          <h3>Approvals</h3>
          <p className="tiny">{state.approvals.filter((a) => a.status === 'pending').length} waiting. Nothing outside the app executes without a confirm.</p>
          <Link to="/approvals">Review queue</Link>
        </section>
      </div>
    </>
  )
}

function ClosingBox({ id, value }: { id: string; value: string }) {
  const { saveClosingThought } = useLifeOS()
  return (
    <>
      <h3>Your closing thought</h3>
      <p className="tiny">Kept beside the AI summary, never replacing it.</p>
      <textarea defaultValue={value} onBlur={(e) => saveClosingThought(id, e.target.value)} />
    </>
  )
}
