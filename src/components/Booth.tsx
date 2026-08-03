import { useEffect, useState } from 'react'
import type { FilterId } from '../types'
import { FILTERS, SHOTS_PER_STRIP } from '../types'
import { getFilterCss } from '../lib/photo'

interface BoothProps {
  videoRef: React.RefObject<HTMLVideoElement | null>
  ready: boolean
  error: string | null
  demoMode: boolean
  filterId: FilterId
  photos: string[]
  counting: number | null
  flashing: boolean
  busy: boolean
  onFilterChange: (id: FilterId) => void
  onStartSequence: () => void
  onRetryCamera: () => void
  onEnableDemo: () => void
  onBack: () => void
}

export function Booth({
  videoRef,
  ready,
  error,
  demoMode,
  filterId,
  photos,
  counting,
  flashing,
  busy,
  onFilterChange,
  onStartSequence,
  onRetryCamera,
  onEnableDemo,
  onBack,
}: BoothProps) {
  const [countKey, setCountKey] = useState(0)

  useEffect(() => {
    if (counting !== null) setCountKey((k) => k + 1)
  }, [counting])

  const remaining = SHOTS_PER_STRIP - photos.length
  const live = demoMode || ready
  const canShoot = live && !busy && remaining > 0

  return (
    <section className="booth" aria-label="Photobooth session">
      <header className="booth-top">
        <h1 className="booth-brand">POPSTRIP</h1>
        <div className="shot-meter" aria-label={`${photos.length} of ${SHOTS_PER_STRIP} shots`}>
          {Array.from({ length: SHOTS_PER_STRIP }, (_, i) => (
            <span key={i} className={i < photos.length ? 'filled' : ''} />
          ))}
        </div>
        <button type="button" className="btn btn-ghost" onClick={onBack}>
          Exit
        </button>
      </header>

      <div className="booth-main">
        <div className="viewfinder">
          {demoMode ? (
            <div className="demo-stage" aria-label="Demo mode preview">
              <p className="demo-badge">Demo Mode</p>
              <p className="demo-hint">Strike imaginary poses — the booth will invent the rest.</p>
            </div>
          ) : (
            <video
              ref={videoRef}
              playsInline
              muted
              autoPlay
              style={{ filter: getFilterCss(filterId) }}
            />
          )}
          <div className="viewfinder-overlay viewfinder-corners" aria-hidden="true">
            <span />
          </div>

          {counting !== null && (
            <div className="countdown" aria-live="assertive">
              <span key={countKey} className="countdown-num">
                {counting}
              </span>
            </div>
          )}

          <div className={`flash-burst${flashing ? ' active' : ''}`} aria-hidden="true" />

          {!live && (
            <div className="camera-status">
              {error ? (
                <>
                  <p>{error}</p>
                  <div className="cta-row">
                    <button type="button" className="btn btn-primary" onClick={onRetryCamera}>
                      Try Again
                    </button>
                    <button type="button" className="btn btn-ghost" onClick={onEnableDemo}>
                      Demo Mode
                    </button>
                  </div>
                </>
              ) : (
                <p>Warming up the flash… allow camera access when prompted.</p>
              )}
            </div>
          )}
        </div>

        <aside className="side-panel">
          <div className="panel-block">
            <h3>Look</h3>
            <div className="filter-grid" role="group" aria-label="Photo filters">
              {FILTERS.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  className={`filter-chip${filterId === f.id ? ' active' : ''}`}
                  onClick={() => onFilterChange(f.id)}
                  disabled={busy}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          <div className="panel-block">
            <h3>Takes</h3>
            <div className="thumb-row">
              {Array.from({ length: SHOTS_PER_STRIP }, (_, i) => (
                <div key={i} className="thumb">
                  {photos[i] ? (
                    <img src={photos[i]} alt={`Take ${i + 1}`} />
                  ) : null}
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>

      <div className="booth-actions">
        <button
          type="button"
          className="btn btn-primary"
          onClick={onStartSequence}
          disabled={!canShoot}
        >
          {photos.length === 0
            ? 'Start Strip · 4 Shots'
            : remaining > 0
              ? `Continue · ${remaining} left`
              : 'Developing…'}
        </button>
      </div>
    </section>
  )
}
