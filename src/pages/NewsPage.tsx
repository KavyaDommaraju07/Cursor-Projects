import { useMemo, useState } from 'react'
import { PageHeader } from '../components/ModuleKit'
import { useLifeOS } from '../store/LifeOSContext'
import { validateDailyEdition } from '../lib/newsValidate'
import type { DailyNewsEdition, WeeklyNewsEdition } from '../types'

export function NewsPage() {
  const { state, generateNews, addCustomFeed, bookmarkNews } = useLifeOS()
  const [tab, setTab] = useState<'daily' | 'weekly' | 'archive'>('daily')
  const dailies = state.news.filter((n) => n.kind === 'daily') as DailyNewsEdition[]
  const weeklies = state.news.filter((n) => n.kind === 'weekly') as WeeklyNewsEdition[]
  const daily = dailies.at(-1)
  const weekly = weeklies.at(-1)

  return (
    <>
      <PageHeader
        title="News brief"
        lede="Lives entirely in the app. Daily at 9:00 AM, weekly Sunday 9:00 AM. Every edition archives with a download. No email sending."
        actions={
          <>
            <button className="btn" onClick={() => generateNews('daily')}>
              Generate daily
            </button>
            <button className="btn ghost" onClick={() => generateNews('weekly')}>
              Generate weekly
            </button>
          </>
        }
      />
      <div className="tabs">
        <button className={tab === 'daily' ? 'on' : ''} onClick={() => setTab('daily')}>
          Kavya’s Morning News Brief
        </button>
        <button className={tab === 'weekly' ? 'on' : ''} onClick={() => setTab('weekly')}>
          The Inky Edit
        </button>
        <button className={tab === 'archive' ? 'on' : ''} onClick={() => setTab('archive')}>
          Archive
        </button>
      </div>
      {tab === 'daily' && daily && <DailyView edition={daily} />}
      {tab === 'weekly' && weekly && <WeeklyView edition={weekly} onNotes={bookmarkNews} />}
      {tab === 'archive' && (
        <div className="card">
          <h3>Archive</h3>
          {[...dailies, ...weeklies].map((ed) => (
            <div key={ed.kind + ed.edition_date + ed.edition_number} className="item">
              <span>
                {ed.kind} · {ed.edition_date} · #{ed.edition_number}
              </span>
              <button className="btn ghost" onClick={() => downloadEdition(ed)}>
                Download JSON
              </button>
            </div>
          ))}
          <h3>Custom feeds</h3>
          <form
            className="row"
            onSubmit={(e) => {
              e.preventDefault()
              const fd = new FormData(e.currentTarget)
              addCustomFeed(String(fd.get('url')), String(fd.get('topic')))
              e.currentTarget.reset()
            }}
          >
            <label className="field">
              Feed URL
              <input name="url" />
            </label>
            <label className="field">
              Topic tag
              <input name="topic" />
            </label>
            <button className="btn ghost" type="submit" style={{ alignSelf: 'end' }}>
              Add to research pool
            </button>
          </form>
          {state.customFeeds.map((f) => (
            <div key={f.id} className="tiny">
              {f.topic}: {f.url}
            </div>
          ))}
        </div>
      )}
    </>
  )
}

function DailyView({ edition }: { edition: DailyNewsEdition }) {
  const check = useMemo(() => validateDailyEdition(edition), [edition])
  return (
    <article className="daily-news">
      <div className="daily-mast">
        <div>
          <div className="kicker">Kavya’s Morning News Brief</div>
          <h1 style={{ margin: '6px 0' }}>Edition {edition.edition_number}</h1>
          <div className="hand">{edition.edition_date}</div>
        </div>
        <button className="btn ghost" onClick={() => downloadEdition(edition)}>
          Download
        </button>
      </div>
      <p className="hand">{edition.editor_note}</p>
      {!check.ok && <p className="tiny">Validator notes: {check.issues.join('; ')}</p>}
      <div className="ticker">
        {(edition.ticker ?? []).map((t) => (
          <span key={t.title}>
            <strong>{t.title}</strong> {t.detail}
          </span>
        ))}
      </div>
      {edition.sections.map((s) => (
        <section key={s.id}>
          <div className="kicker">{s.kicker}</div>
          <h2>{s.title}</h2>
          {s.articles.map((a) => (
            <div key={a.headline} className="article-block">
              <span className="badge">{a.category}</span>
              <h3 className="headline">{a.headline}</h3>
              <p>
                <em>{a.dek}</em>
              </p>
              <p className="drop">{a.body}</p>
              <p className="hand">Vibe check — {a.vibecheck}</p>
              <p className="tiny">
                Sources:{' '}
                {a.sources.map((src) => (
                  <a key={src.url} href={src.url} target="_blank" rel="noreferrer" style={{ marginRight: 8 }}>
                    {src.outlet}
                  </a>
                ))}
              </p>
            </div>
          ))}
          {s.snippets.map((sn) => (
            <p key={sn.headline} className="tiny">
              Snippet · {sn.outlet}: {sn.headline} — <a href={sn.url}>{sn.dek}</a>
            </p>
          ))}
          {s.bulletin && (
            <div>
              <div className="kicker">{s.bulletin.title}</div>
              {s.bulletin.items.map((i) => (
                <div key={i.title} className="tiny">
                  {i.title} — {i.detail} {i.url ? <a href={i.url}>link</a> : null}
                </div>
              ))}
            </div>
          )}
        </section>
      ))}
    </article>
  )
}

function WeeklyView({
  edition,
  onNotes,
}: {
  edition: WeeklyNewsEdition
  onNotes: (date: string, headline: string, notes: string) => void
}) {
  return (
    <article className="weekly-news">
      <div className="kicker" style={{ color: '#2f4a32' }}>
        The Inky Edit
      </div>
      <h1>
        {edition.week_start} → {edition.week_end}
      </h1>
      <p>{edition.editor_note}</p>
      {edition.sections.map((s) => (
        <section key={s.id} style={{ marginTop: 22 }}>
          <h2 className={s.format === 'opinion' ? 'op-head' : ''}>{s.title}</h2>
          {s.articles?.map((a) => (
            <div key={a.headline} className={s.format === 'opinion' ? 'lavender' : ''} style={{ marginBottom: 16 }}>
              <h3 className={s.format === 'opinion' ? 'op-head' : ''}>{a.headline}</h3>
              <p style={{ whiteSpace: 'pre-wrap' }}>{a.body}</p>
              <p className="tiny">
                {a.sources.filter((x) => x.url).map((x) => x.outlet).join(' · ')}
              </p>
              <label className="field">
                Star / notes (autosaves on blur)
                <textarea
                  defaultValue={a.notes ?? ''}
                  onBlur={(e) => onNotes(edition.edition_date, a.headline, e.target.value)}
                />
              </label>
            </div>
          ))}
          {s.rows?.map((r) => (
            <div key={r.title} className="item">
              <strong>{r.title}</strong>
              <span className="tiny">{r.detail}</span>
            </div>
          ))}
          {s.boxes?.map((b) => (
            <div key={b.sector} className="card" style={{ marginTop: 8 }}>
              <h3>{b.sector}</h3>
              {b.startups.map((st) => (
                <div key={st.name} className="item">
                  <a href={st.url}>{st.name}</a>
                  <span className="tiny">
                    {st.note}
                    {st.indian ? ' · India' : ''}
                  </span>
                </div>
              ))}
            </div>
          ))}
        </section>
      ))}
      <button className="btn ghost" onClick={() => downloadEdition(edition)}>
        Download
      </button>
    </article>
  )
}

function downloadEdition(ed: DailyNewsEdition | WeeklyNewsEdition) {
  const blob = new Blob([JSON.stringify(ed, null, 2)], { type: 'application/json' })
  const a = document.createElement('a')
  a.href = URL.createObjectURL(blob)
  a.download = `${ed.kind}-${ed.edition_date}.json`
  a.click()
}
