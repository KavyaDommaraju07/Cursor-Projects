interface WelcomeProps {
  parting: boolean
  onEnter: () => void
}

export function Welcome({ parting, onEnter }: WelcomeProps) {
  return (
    <section className={`welcome${parting ? ' parting' : ''}`} aria-label="Welcome">
      <div className="welcome-stage">
        <div className="curtain-frame">
          <div className="booth-lights" aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
            <span />
          </div>

          <div className="curtain curtain-left" aria-hidden="true" />
          <div className="curtain curtain-right" aria-hidden="true" />

          <div className="welcome-copy">
            <h1 className="brand">POPSTRIP</h1>
            <p className="tagline">
              Duck behind the curtain, strike four poses, and walk out with a
              classic booth strip.
            </p>
            <div className="cta-row">
              <button
                type="button"
                className="btn btn-primary"
                onClick={onEnter}
                disabled={parting}
              >
                Step Inside
              </button>
            </div>
          </div>
        </div>

        <div className="booth-plinth">
          <span className="plinth-label">Insert smile · Press flash</span>
          <div className="plinth-dots" aria-hidden="true">
            <i />
            <i />
            <i />
          </div>
        </div>
      </div>
    </section>
  )
}
