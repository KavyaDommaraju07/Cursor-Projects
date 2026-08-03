import type { FilterId } from '../types'
import { FILTERS } from '../types'

export function getFilterCss(id: FilterId): string {
  return FILTERS.find((f) => f.id === id)?.css ?? 'none'
}

/** Capture a mirrored still from the live video with the active filter. */
export function captureFrame(
  video: HTMLVideoElement,
  filterId: FilterId,
): string {
  const width = video.videoWidth || 640
  const height = video.videoHeight || 480
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext('2d')
  if (!ctx) return ''

  ctx.filter = getFilterCss(filterId)
  // Mirror to match the selfie preview
  ctx.translate(width, 0)
  ctx.scale(-1, 1)
  ctx.drawImage(video, 0, 0, width, height)
  ctx.setTransform(1, 0, 0, 1, 0, 0)
  ctx.filter = 'none'

  return canvas.toDataURL('image/jpeg', 0.92)
}

export async function composeStrip(
  photos: string[],
  brand = 'POPSTRIP',
): Promise<string> {
  const stripWidth = 400
  const margin = 28
  const gap = 16
  const photoWidth = stripWidth - margin * 2
  const photoHeight = Math.round(photoWidth * 0.75)
  const footerHeight = 72
  const topPad = 24
  const stripHeight =
    topPad + photos.length * photoHeight + (photos.length - 1) * gap + footerHeight + margin

  const canvas = document.createElement('canvas')
  canvas.width = stripWidth
  canvas.height = stripHeight
  const ctx = canvas.getContext('2d')
  if (!ctx) return ''

  // Film paper
  ctx.fillStyle = '#FAF6F0'
  ctx.fillRect(0, 0, stripWidth, stripHeight)

  // Soft paper grain
  for (let i = 0; i < 1800; i++) {
    const x = Math.random() * stripWidth
    const y = Math.random() * stripHeight
    const a = Math.random() * 0.04
    ctx.fillStyle = `rgba(40, 30, 20, ${a})`
    ctx.fillRect(x, y, 1.2, 1.2)
  }

  // Side sprocket hints
  ctx.fillStyle = '#E8E0D4'
  for (let y = 18; y < stripHeight - 18; y += 22) {
    ctx.beginPath()
    ctx.roundRect(8, y, 8, 10, 2)
    ctx.fill()
    ctx.beginPath()
    ctx.roundRect(stripWidth - 16, y, 8, 10, 2)
    ctx.fill()
  }

  const images = await Promise.all(
    photos.map(
      (src) =>
        new Promise<HTMLImageElement>((resolve, reject) => {
          const img = new Image()
          img.onload = () => resolve(img)
          img.onerror = reject
          img.src = src
        }),
    ),
  )

  images.forEach((img, i) => {
    const y = topPad + i * (photoHeight + gap)
    // Shadow
    ctx.fillStyle = 'rgba(20, 40, 40, 0.08)'
    ctx.fillRect(margin + 3, y + 3, photoWidth, photoHeight)

    // Photo
    const scale = Math.max(photoWidth / img.width, photoHeight / img.height)
    const sw = photoWidth / scale
    const sh = photoHeight / scale
    const sx = (img.width - sw) / 2
    const sy = (img.height - sh) / 2
    ctx.drawImage(img, sx, sy, sw, sh, margin, y, photoWidth, photoHeight)

    // Thin inner border
    ctx.strokeStyle = 'rgba(20, 40, 40, 0.12)'
    ctx.lineWidth = 2
    ctx.strokeRect(margin + 1, y + 1, photoWidth - 2, photoHeight - 2)
  })

  // Brand footer
  const footerY = stripHeight - footerHeight
  ctx.fillStyle = '#0F3D3E'
  ctx.font = '700 22px "Lilita One", system-ui, sans-serif'
  ctx.textAlign = 'center'
  ctx.fillText(brand, stripWidth / 2, footerY + 28)

  ctx.fillStyle = '#C23B3B'
  ctx.font = '700 11px "Space Mono", monospace'
  const date = new Date().toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
  ctx.fillText(date.toUpperCase(), stripWidth / 2, footerY + 50)

  return canvas.toDataURL('image/png')
}

export function downloadDataUrl(dataUrl: string, filename: string) {
  const link = document.createElement('a')
  link.href = dataUrl
  link.download = filename
  link.click()
}

/** Fun stand-in frames when the camera is unavailable (demo mode). */
export function makeDemoFrame(index: number, filterId: FilterId): string {
  const width = 960
  const height = 720
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext('2d')
  if (!ctx) return ''

  const palettes = [
    ['#146b6e', '#ff7a59', '#ffd166'],
    ['#0f3d3e', '#c23b3b', '#7ec8c4'],
    ['#1a5557', '#ffd166', '#ff7a59'],
    ['#0a2425', '#7ec8c4', '#faf6f0'],
  ]
  const [a, b, c] = palettes[index % palettes.length]

  const grad = ctx.createLinearGradient(0, 0, width, height)
  grad.addColorStop(0, a)
  grad.addColorStop(0.55, b)
  grad.addColorStop(1, c)
  ctx.fillStyle = grad
  ctx.fillRect(0, 0, width, height)

  // Soft vignette circles
  for (let i = 0; i < 5; i++) {
    ctx.beginPath()
    ctx.fillStyle = `rgba(250, 246, 240, ${0.08 + i * 0.03})`
    ctx.arc(
      width * (0.25 + (i % 3) * 0.25),
      height * (0.3 + (i % 2) * 0.35),
      80 + i * 30,
      0,
      Math.PI * 2,
    )
    ctx.fill()
  }

  // Face stand-in
  ctx.fillStyle = 'rgba(250, 246, 240, 0.92)'
  ctx.beginPath()
  ctx.ellipse(width / 2, height / 2 - 20, 110, 130, 0, 0, Math.PI * 2)
  ctx.fill()

  ctx.fillStyle = a
  ctx.beginPath()
  ctx.arc(width / 2 - 40, height / 2 - 40, 14, 0, Math.PI * 2)
  ctx.arc(width / 2 + 40, height / 2 - 40, 14, 0, Math.PI * 2)
  ctx.fill()

  ctx.strokeStyle = a
  ctx.lineWidth = 6
  ctx.lineCap = 'round'
  ctx.beginPath()
  ctx.arc(width / 2, height / 2 + 20, 36, 0.15 * Math.PI, 0.85 * Math.PI)
  ctx.stroke()

  ctx.fillStyle = 'rgba(10, 36, 37, 0.75)'
  ctx.font = '700 28px "Space Mono", monospace'
  ctx.textAlign = 'center'
  ctx.fillText(`POSE ${index + 1}`, width / 2, height - 48)

  if (filterId !== 'original') {
    const filtered = document.createElement('canvas')
    filtered.width = width
    filtered.height = height
    const fctx = filtered.getContext('2d')
    if (fctx) {
      fctx.filter = getFilterCss(filterId)
      fctx.drawImage(canvas, 0, 0)
      return filtered.toDataURL('image/jpeg', 0.92)
    }
  }

  return canvas.toDataURL('image/jpeg', 0.92)
}
