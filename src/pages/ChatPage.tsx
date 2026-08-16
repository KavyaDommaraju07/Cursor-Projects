import { useState } from 'react'
import { PageHeader } from '../components/ModuleKit'
import { useLifeOS } from '../store/LifeOSContext'

export function ChatPage() {
  const { state, chat, finishRecalibration } = useLifeOS()
  const [text, setText] = useState('')
  const last = state.chat.at(-1)
  const waitingRecalc = last?.mode === 'recalibration' && last.role === 'assistant'

  return (
    <>
      <PageHeader
        title="Context layer"
        lede="Grounded on modules, goals, live finance/health, calendar, email metadata, and read-only Notion / Obsidian / GoodNotes. Advisory only."
      />
      <div className="chat-log">
        {state.chat.map((m) => (
          <div key={m.id} className={`bubble ${m.role}`}>
            {m.text}
          </div>
        ))}
      </div>
      <form
        className="row"
        style={{ marginTop: 16, maxWidth: 760 }}
        onSubmit={(e) => {
          e.preventDefault()
          if (!text.trim()) return
          if (waitingRecalc) finishRecalibration(text.trim())
          else chat(text.trim())
          setText('')
        }}
      >
        <label className="field">
          {waitingRecalc ? 'Answer the clarifying questions' : 'Message'}
          <textarea value={text} onChange={(e) => setText(e.target.value)} />
        </label>
        <button className="btn" type="submit" style={{ alignSelf: 'end' }}>
          Send
        </button>
      </form>
      <p className="tiny" style={{ marginTop: 10 }}>
        Overnight flags:{' '}
        {state.anomalies.map((a) => a.text).join(' · ') || 'none'}
      </p>
    </>
  )
}
