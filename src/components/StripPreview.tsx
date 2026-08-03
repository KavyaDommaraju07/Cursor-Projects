interface StripPreviewProps {
  stripUrl: string
  onDownload: () => void
  onRetake: () => void
  onHome: () => void
}

export function StripPreview({
  stripUrl,
  onDownload,
  onRetake,
  onHome,
}: StripPreviewProps) {
  return (
    <section className="strip-stage" aria-label="Your photo strip">
      <div className="strip-layout">
        <h2>Fresh from the booth</h2>
        <p className="result-note">Your strip is ready — save it or hop back in.</p>

        <div className="strip-frame">
          <img src={stripUrl} alt="Your Popstrip photo booth strip" />
        </div>

        <div className="strip-actions">
          <button type="button" className="btn btn-primary" onClick={onDownload}>
            Download Strip
          </button>
          <button type="button" className="btn btn-ghost" onClick={onRetake}>
            Retake
          </button>
          <button type="button" className="btn btn-ghost" onClick={onHome}>
            Home
          </button>
        </div>
      </div>
    </section>
  )
}
