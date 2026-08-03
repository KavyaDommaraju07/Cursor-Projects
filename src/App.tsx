import { useCallback, useEffect, useRef, useState } from 'react'
import { Welcome } from './components/Welcome'
import { Booth } from './components/Booth'
import { StripPreview } from './components/StripPreview'
import { useCamera } from './hooks/useCamera'
import {
  captureFrame,
  composeStrip,
  downloadDataUrl,
  makeDemoFrame,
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
  const [demoMode, setDemoMode] = useState(false)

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
    setDemoMode(false)
    setStage('welcome')
  }, [stop])

  const enterBooth = useCallback(() => {
    setParting(true)
    setDemoMode(false)
    window.setTimeout(() => {
      setStage('booth')
      setPhotos([])
      setStripUrl(null)
      void start()
    }, 900)
  }, [start])

  const enableDemo = useCallback(() => {
    stop()
    setDemoMode(true)
  }, [stop])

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
    if (demoMode) {
      setFlashing(true)
      const frame = makeDemoFrame(photosRef.current.length, filterId)
      await wait(420)
      setFlashing(false)
      return frame
    }

    const video = videoRef.current
    if (!video || video.videoWidth === 0) return null

    setFlashing(true)
    const frame = captureFrame(video, filterId)
    await wait(420)
    setFlashing(false)
    return frame
  }, [demoMode, filterId, videoRef])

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
    if (busy || sequenceRef.current) return
    if (!demoMode && !ready) return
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
  }, [busy, demoMode, ready, runCountdown, snap, finishStrip])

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
    if (!demoMode) void start()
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
          demoMode={demoMode}
          filterId={filterId}
          photos={photos}
          counting={counting}
          flashing={flashing}
          busy={busy}
          onFilterChange={setFilterId}
          onStartSequence={() => void startSequence()}
          onRetryCamera={() => {
            setDemoMode(false)
            void start()
          }}
          onEnableDemo={enableDemo}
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
