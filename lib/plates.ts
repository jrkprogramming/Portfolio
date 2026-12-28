// Pure helpers for the plates carousel. No DOM access in here.

/** `#rrggbb` as an rgba() string, so the tint needs no `color-mix` support. */
export function tint(hex: string, alpha = 0.09): string {
  const match = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(hex.trim())
  if (!match) return `rgba(26, 26, 25, ${alpha})`
  const [r, g, b] = match.slice(1).map((part) => parseInt(part, 16))
  return `rgba(${r}, ${g}, ${b}, ${alpha})`
}

/** 1 becomes "01". */
export function pad2(n: number): string {
  return String(n).padStart(2, '0')
}

/**
 * How far a plate sits from the middle of the strip, in plate steps, clamped
 * to -1..1: 0 is centred, 1 is a whole step away or more.
 */
export function offsetFromCentre(plateCentre: number, stripCentre: number, step: number): number {
  if (step <= 0) return 0
  return Math.max(-1, Math.min(1, (plateCentre - stripCentre) / step))
}

/**
 * The look of a plate at a given offset: tilt up to 10 degrees, recede up to
 * 90px behind the strip plane (translateZ under the strip's perspective),
 * scale to 0.97 and opacity to 0.88 at a full step away.
 */
export function plateLook(offset: number): { rotate: number; scale: number; opacity: number; depth: number } {
  const distance = Math.abs(offset)
  return {
    rotate: -offset * 10,
    scale: 1 - 0.03 * distance,
    opacity: 1 - 0.12 * distance,
    depth: -90 * distance,
  }
}
