import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/outline'
import type { Screen } from '../data/apps'
import { offsetFromCentre, pad2, plateLook, tint } from '../lib/plates'
import Phone from './Phone'

type Props = { app: string; screens: Screen[]; tone: string }

const PHONE_WIDTH = 'min(250px, 58vw)'
const SIZES = '(min-width: 1024px) 250px, 58vw'
const DRAG_THRESHOLD = 4

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

const arrow =
  'focusRing inline-flex h-11 w-11 items-center justify-center rounded-full border border-ink text-ink transition-colors hover:bg-ink hover:text-paper aria-disabled:opacity-40 aria-disabled:hover:bg-transparent aria-disabled:hover:text-ink'

/** A swipeable strip of phone screens, one per plate. */
function Plates({ app, screens, tone }: Props) {
  const strip = useRef<HTMLDivElement>(null)
  const plates = useRef<(HTMLDivElement | null)[]>([])
  const frame = useRef(0)
  const activeRef = useRef(0)
  const drag = useRef<{ x: number; left: number; moved: boolean } | null>(null)
  const [active, setActive] = useState(0)
  const last = screens.length - 1

  // Read the scroll position: tilt the plates (unless motion is reduced) and find the centred one.
  const update = useCallback(() => {
    frame.current = 0
    const node = strip.current
    if (!node) return
    const list = plates.current.filter((plate): plate is HTMLDivElement => plate !== null)
    if (!list.length) return
    const centre = node.scrollLeft + node.clientWidth / 2
    const step = list.length > 1 ? list[1].offsetLeft - list[0].offsetLeft : list[0].offsetWidth
    const calm = reducedMotion()
    let nearest = 0
    let best = Infinity
    list.forEach((plate, index) => {
      const offset = offsetFromCentre(plate.offsetLeft + plate.offsetWidth / 2, centre, step)
      if (Math.abs(offset) < best) {
        best = Math.abs(offset)
        nearest = index
      }
      if (calm) {
        plate.style.transform = ''
        plate.style.opacity = ''
        return
      }
      const look = plateLook(offset)
      plate.style.transform = `rotateY(${look.rotate}deg) translateZ(${look.depth}px) scale(${look.scale})`
      plate.style.opacity = String(look.opacity)
    })
    if (nearest !== activeRef.current) {
      activeRef.current = nearest
      setActive(nearest)
    }
  }, [])

  const schedule = useCallback(() => {
    if (!frame.current) frame.current = requestAnimationFrame(update)
  }, [update])

  useEffect(() => {
    const node = strip.current
    if (!node) return
    update()
    const resize = new ResizeObserver(schedule)
    resize.observe(node)
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    motion.addEventListener('change', schedule)
    return () => {
      resize.disconnect()
      motion.removeEventListener('change', schedule)
      cancelAnimationFrame(frame.current)
      frame.current = 0
    }
  }, [update, schedule])

  const go = useCallback(
    (index: number) => {
      const node = strip.current
      const plate = plates.current[Math.max(0, Math.min(last, index))]
      if (!node || !plate) return
      node.scrollTo({
        left: plate.offsetLeft + plate.offsetWidth / 2 - node.clientWidth / 2,
        behavior: reducedMotion() ? 'auto' : 'smooth',
      })
    },
    [last],
  )

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault()
      go(activeRef.current - 1)
    } else if (event.key === 'ArrowRight') {
      event.preventDefault()
      go(activeRef.current + 1)
    }
  }

  // Mouse drag only. Touch scrolls the strip natively.
  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    const node = strip.current
    if (!node || event.pointerType !== 'mouse' || event.button !== 0) return
    drag.current = { x: event.clientX, left: node.scrollLeft, moved: false }
    node.style.scrollSnapType = 'none'
    node.style.scrollBehavior = 'auto'
  }

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const node = strip.current
    const state = drag.current
    if (!node || !state) return
    const dx = event.clientX - state.x
    if (!state.moved && Math.abs(dx) < DRAG_THRESHOLD) return
    if (!state.moved) {
      state.moved = true
      node.setPointerCapture(event.pointerId)
    }
    node.scrollLeft = state.left - dx
  }

  const onPointerEnd = (event: PointerEvent<HTMLDivElement>) => {
    const node = strip.current
    if (!node || !drag.current) return
    drag.current = null
    if (node.hasPointerCapture(event.pointerId)) node.releasePointerCapture(event.pointerId)
    node.style.scrollSnapType = ''
    node.style.scrollBehavior = ''
    // Settle on the nearest plate.
    update()
    go(activeRef.current)
  }

  const label = `${app} app screens`

  return (
    <div className="mt-10 sm:mt-12">
      <div className="relative border-y border-rule" style={{ backgroundColor: tint(tone) }}>
        <p className="monoLabel pointer-events-none absolute right-4 top-4 z-10 tabular-nums sm:right-6" aria-hidden="true">
          {pad2(active + 1)} / {pad2(screens.length)}
        </p>
        <div
          ref={strip}
          role="region"
          aria-roledescription="carousel"
          aria-label={label}
          tabIndex={0}
          onScroll={schedule}
          onKeyDown={onKeyDown}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerEnd}
          onPointerCancel={onPointerEnd}
          onDragStart={(event) => event.preventDefault()}
          style={{ paddingInline: `calc(50% - ${PHONE_WIDTH} / 2)` }}
          className="platesStrip relative flex cursor-grab gap-6 overflow-x-auto overflow-y-hidden py-12 [perspective:1200px] active:cursor-grabbing sm:gap-10 sm:py-14"
        >
          {screens.map((screen, index) => (
            <div
              key={screen.src}
              ref={(node) => {
                plates.current[index] = node
              }}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${screens.length}`}
              style={{ width: PHONE_WIDTH }}
              className="plate shrink-0 select-none will-change-transform"
            >
              <Phone screen={screen} sizes={SIZES} eager={index === 0} className="w-full" />
            </div>
          ))}
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
        <p className="monoLabel min-w-0 flex-1" aria-live="polite">
          FIG. {pad2(active + 1)}: {screens[active].caption}
        </p>
        <div className="flex gap-2">
          <button
            type="button"
            aria-label={`Previous screen of ${app}`}
            aria-disabled={active === 0}
            onClick={() => active > 0 && go(active - 1)}
            className={arrow}
          >
            <ChevronLeftIcon className="h-5 w-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label={`Next screen of ${app}`}
            aria-disabled={active === last}
            onClick={() => active < last && go(active + 1)}
            className={arrow}
          >
            <ChevronRightIcon className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  )
}

export default Plates
