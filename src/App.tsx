import { useCallback, useEffect, useRef, useState } from 'react'
import { Welcome } from './components/Welcome'
import { Booth } from './components/Booth'
import { StripPreview } from './components/StripPreview'
import { useCamera } from './hooks/useCamera'
import {
  captureFrame,
  composeStrip,
  downloadDataUrl,
} from './lib/photo'
import type { AppStage, FilterId } from './types'
import { COUNTDOWN_FROM, SHOTS_PER_STRIP } from './types'

export default function App() {
  const [stage, setStage] = useState<AppStage>('welcome')
  const [parting, setParting] = useState(false)
  const [filterId, setFilterId] = useState<FilterId>('original')
  const [photos, setPhotos] = useState<string[]>([])
  const [counting, setCounting] = useState<number | null>(null)
  const [flashing, setFlashing] = useState(false)
  const [busy, setBusy] = useState(false)
  const [stripUrl, setStripUrl] = useState<string | null>(null)

  const { videoRef, ready, error, start, stop } = useCamera()
  const sequenceRef = useRef(false)
  const photosRef = useRef<string[]>([])

  useEffect(() => {
    photosRef.current = photos
  }, [photos])

  const goHome = useCallback(() => {
    sequenceRef.current = false
    stop()
    setParting(false)
    setPhotos([])
    setStripUrl(null)
    setCounting(null)
    setBusy(false)
    setFlashing(false)
    setStage('welcome')
  }, [stop])

  const enterBooth = useCallback(() => {
    setParting(true)
    window.setTimeout(() => {
      setStage('booth')
      setPhotos([])
      setStripUrl(null)
      void start()
    }, 900)
  }, [start])

  const wait = (ms: number) =>
    new Promise<void>((resolve) => {
      window.setTimeout(resolve, ms)
    })

  const runCountdown = useCallback(async () => {
    for (let n = COUNTDOWN_FROM; n >= 1; n--) {
      if (!sequenceRef.current) return false
      setCounting(n)
      await wait(900)
    }
    setCounting(null)
    return sequenceRef.current
  }, [])

  const snap = useCallback(async () => {
    const video = videoRef.current
    if (!video || video.videoWidth === 0) return null

    setFlashing(true)
    const frame = captureFrame(video, filterId)
    await wait(420)
    setFlashing(false)
    return frame
  }, [filterId, videoRef])

  const finishStrip = useCallback(async (shots: string[]) => {
    setBusy(true)
    try {
      const url = await composeStrip(shots)
      setStripUrl(url)
      setStage('strip')
      stop()
    } finally {
      setBusy(false)
      sequenceRef.current = false
    }
  }, [stop])

  const startSequence = useCallback(async () => {
    if (busy || sequenceRef.current || !ready) return
    sequenceRef.current = true
    setBusy(true)

    let shots = [...photosRef.current]

    try {
      while (shots.length < SHOTS_PER_STRIP && sequenceRef.current) {
        const ok = await runCountdown()
        if (!ok) break

        const frame = await snap()
        if (!frame) break

        shots = [...shots, frame]
        setPhotos(shots)

        if (shots.length < SHOTS_PER_STRIP) {
          await wait(550)
        }
      }

      if (shots.length >= SHOTS_PER_STRIP && sequenceRef.current) {
        await finishStrip(shots)
      } else {
        setBusy(false)
        sequenceRef.current = false
      }
    } catch {
      setBusy(false)
      sequenceRef.current = false
    }
  }, [busy, ready, runCountdown, snap, finishStrip])

  const handleDownload = () => {
    if (!stripUrl) return
    const stamp = new Date().toISOString().slice(0, 10)
    downloadDataUrl(stripUrl, `popstrip-${stamp}.png`)
  }

  const handleRetake = () => {
    setPhotos([])
    setStripUrl(null)
    setCounting(null)
    setBusy(false)
    setFlashing(false)
    sequenceRef.current = false
    setStage('booth')
    void start()
  }

  return (
    <div className="app-shell">
      {stage === 'welcome' && (
        <Welcome parting={parting} onEnter={enterBooth} />
      )}
      {stage === 'booth' && (
        <Booth
          videoRef={videoRef}
          ready={ready}
          error={error}
          filterId={filterId}
          photos={photos}
          counting={counting}
          flashing={flashing}
          busy={busy}
          onFilterChange={setFilterId}
          onStartSequence={() => void startSequence()}
          onRetryCamera={() => void start()}
          onBack={goHome}
        />
      )}
      {stage === 'strip' && stripUrl && (
        <StripPreview
          stripUrl={stripUrl}
          onDownload={handleDownload}
          onRetake={handleRetake}
          onHome={goHome}
        />
      )}
    </div>
  )
}
