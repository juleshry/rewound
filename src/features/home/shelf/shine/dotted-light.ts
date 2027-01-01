export interface Box {
  x: number
  y: number
  width: number
  height: number
}

/** From the brightest dots to the faintest. */
export type Tones = [bright: string, middle: string, faint: string]

interface Light {
  /** How far the front of the light has travelled, in CSS pixels. */
  front: number
  /** A poster's width, which the light's own size is relative to. */
  unit: number
  tones: Tones
  pixel_ratio: number
}

// The light leans: this is the direction it travels in, 15 degrees below the horizontal.
const DIRECTION = { x: Math.cos(Math.PI / 12), y: Math.sin(Math.PI / 12) }
const DOT_SIZE = 2.5 // CSS pixels
// In poster widths: a crisp front, then a tail that thins out.
const FRONT = 0.16
const TAIL = 0.95
const DENSITY = 0.92 // below 1, so that the brightest part still shows the poster

// Ordered dithering: each dot of an 8 by 8 block lights up at its own brightness, as evenly spread
// as possible.
const THRESHOLDS = Array.from({ length: 64 }, (_, index) => threshold(index % 8, index >> 3))

/** Distance of a point in the direction the light travels in. */
export function alongLight(x: number, y: number): number {
  return x * DIRECTION.x + y * DIRECTION.y
}

/** How far the front has to go for the whole light to leave the box. */
export function exitOf(box: Box, unit: number): number {
  return alongLight(box.x + box.width, box.y + box.height) + (FRONT + TAIL) * unit
}

/** Draws the part of the light that falls on the box. Boxes share one grid of dots. */
export function drawDottedLight(context: CanvasRenderingContext2D, box: Box, light: Light) {
  const { front, unit, tones, pixel_ratio } = light
  if (front < alongLight(box.x, box.y) || front > exitOf(box, unit)) return

  context.save()
  context.beginPath()
  context.rect(box.x, box.y, box.width, box.height)
  context.clip()

  // Whole device pixels, or the dots blur.
  const size = Math.max(1, Math.round(DOT_SIZE * pixel_ratio)) / pixel_ratio
  const last_row = Math.ceil((box.y + box.height) / size)
  const last_column = Math.ceil((box.x + box.width) / size)
  for (let row = Math.floor(box.y / size); row < last_row; row++) {
    for (let column = Math.floor(box.x / size); column < last_column; column++) {
      const behind = front - alongLight((column + 0.5) * size, (row + 0.5) * size)
      const brightness = brightnessAt(behind / unit)
      if (brightness * DENSITY < (THRESHOLDS[(row & 7) * 8 + (column & 7)] ?? 1)) continue
      context.fillStyle = toneOf(brightness, tones)
      context.fillRect(column * size, row * size, size, size)
    }
  }
  context.restore()
}

/** From 0 to 1, at a distance behind the front in poster widths. */
function brightnessAt(behind: number): number {
  if (behind < 0) return 0
  if (behind < FRONT) return behind / FRONT
  return Math.max(0, 1 - (behind - FRONT) / TAIL) ** 1.6
}

function toneOf(brightness: number, [bright, middle, faint]: Tones): string {
  if (brightness > 0.6) return bright
  return brightness > 0.25 ? middle : faint
}

// The Bayer matrix, by interleaving the bits of both coordinates.
function threshold(x: number, y: number): number {
  let rank = 0
  for (let bit = 0; bit < 3; bit++) {
    const x_bit = (x >> bit) & 1
    const y_bit = (y >> bit) & 1
    rank = rank * 4 + (x_bit ^ y_bit) * 2 + y_bit
  }
  return (rank + 0.5) / 64
}
