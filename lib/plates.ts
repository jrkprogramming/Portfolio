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

/** The look of a plate at a given offset: tilt up to 7 degrees, scale to 0.96, opacity to 0.85. */
export function plateLook(offset: number): { rotate: number; scale: number; opacity: number } {
  const distance = Math.abs(offset)
  return { rotate: -offset * 7, scale: 1 - 0.04 * distance, opacity: 1 - 0.15 * distance }
}
