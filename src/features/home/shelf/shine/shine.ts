import { alongLight, type Box, drawDottedLight, exitOf, type Tones } from "./dotted-light.ts"

export interface Shine {
  /** Sends a beam across all the posters, now and then again every 15 seconds. */
  startBeam: () => void
  dispose: () => void
}

const BEAM_SPEED = 0.0064 // poster widths per millisecond
const BEAM_INTERVAL = 15_000
const GLINT_DURATION = 700
const MAX_PIXEL_RATIO = 2

/**
 * Light made of dots over the posters in `grid`: a beam across the shelf, and a glint on the
 * poster under the mouse. Nothing is drawn in between, or with reduced motion. Motion that
 * never stops would need a pause button.
 */
export function createShine(canvas: HTMLCanvasElement, grid: HTMLElement): Shine {
  const context = canvas.getContext("2d")
  if (!context) return { startBeam: () => {}, dispose: () => {} }

  const posters = [...grid.querySelectorAll<HTMLElement>("[data-poster]")]
  const reduced_motion = matchMedia("(prefers-reduced-motion: reduce)")
  const tones = readTones(canvas)
  const listeners = new AbortController()

  let beam_front: number | null = null
  let glint: { poster: HTMLElement; progress: number } | null = null
  let hovered: HTMLElement | null = null
  let last_time = 0
  let frame = 0
  let timer = 0

  function tick(time: number) {
    // A tab that comes back from the background carries on, instead of jumping ahead.
    const elapsed = Math.min(50, time - last_time)
    last_time = time
    const unit = posters[0]?.offsetWidth ?? 0

    if (beam_front !== null) beam_front += elapsed * BEAM_SPEED * unit
    if (glint) glint.progress += elapsed / GLINT_DURATION
    if (glint && glint.progress >= 1) glint = null
    draw(unit)
    frame = beam_front !== null || glint ? requestAnimationFrame(tick) : 0
  }

  function draw(unit: number) {
    if (!context) return
    const pixel_ratio = fitCanvas(canvas, context)
    const origin = canvas.getBoundingClientRect()
    const boxes = posters.map((poster) => ({ poster, box: boxOf(poster, origin) }))

    if (beam_front !== null && boxes.every(({ box }) => (beam_front ?? 0) > exitOf(box, unit))) {
      beam_front = null
    }
    for (const { poster, box } of boxes) {
      if (beam_front !== null) {
        drawDottedLight(context, box, { front: beam_front, unit, tones, pixel_ratio })
      }
      if (glint?.poster === poster) {
        const entry = alongLight(box.x, box.y)
        const front = entry + easeInOut(glint.progress) * (exitOf(box, unit) - entry)
        drawDottedLight(context, box, { front, unit, tones, pixel_ratio })
      }
    }
  }

  function start() {
    if (frame) return
    last_time = performance.now()
    frame = requestAnimationFrame(tick)
  }

  function startBeam() {
    timer = window.setTimeout(startBeam, BEAM_INTERVAL)
    if (reduced_motion.matches) return
    beam_front = 0
    start()
  }

  // The place around a poster takes the hover: it stays still while the poster grows.
  function onPointerOver({ target, pointerType }: PointerEvent) {
    if (pointerType !== "mouse" || !(target instanceof Node)) return
    const poster = posters.find(({ parentElement }) => parentElement?.contains(target)) ?? null
    if (poster === hovered) return
    hovered = poster
    glint = poster && !reduced_motion.matches ? { poster, progress: 0 } : null
    if (glint) start()
  }

  function onPointerLeave() {
    hovered = null
    glint = null
  }

  grid.addEventListener("pointerover", onPointerOver, { signal: listeners.signal })
  grid.addEventListener("pointerleave", onPointerLeave, { signal: listeners.signal })

  return {
    startBeam,
    dispose: () => {
      listeners.abort()
      cancelAnimationFrame(frame)
      clearTimeout(timer)
    },
  }
}

/** Empties the canvas, at the size it has on the page, and returns its pixel ratio. */
function fitCanvas(canvas: HTMLCanvasElement, context: CanvasRenderingContext2D): number {
  const pixel_ratio = Math.min(MAX_PIXEL_RATIO, window.devicePixelRatio)
  const width = Math.round(canvas.clientWidth * pixel_ratio)
  const height = Math.round(canvas.clientHeight * pixel_ratio)
  if (canvas.width !== width) canvas.width = width
  if (canvas.height !== height) canvas.height = height
  context.setTransform(pixel_ratio, 0, 0, pixel_ratio, 0, 0)
  context.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight)
  return pixel_ratio
}

// Read on each frame, because posters move as they arrive and grow under the mouse.
function boxOf(poster: HTMLElement, origin: DOMRect): Box {
  const { x, y, width, height } = poster.getBoundingClientRect()
  return { x: x - origin.x, y: y - origin.y, width, height }
}

function readTones(canvas: HTMLCanvasElement): Tones {
  const theme = getComputedStyle(canvas)
  return [
    theme.getPropertyValue("--white"),
    theme.getPropertyValue("--pink-light"),
    theme.getPropertyValue("--pink"),
  ]
}

function easeInOut(progress: number): number {
  return progress < 0.5 ? 4 * progress ** 3 : 1 - (2 - 2 * progress) ** 3 / 2
}
