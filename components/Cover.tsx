import { useEffect, useRef, useState } from 'react'

const SEEN_KEY = '***'

/**
 * The cover moment, quoted from aicodingdictionary.com: the wordmark alone on
 * paper, a hairline that draws itself, then the page. Once per session, and
 * never for visitors who ask for reduced motion.
 */
function Cover() {
  const [show, setShow] = useState(false)
  const [gone, setGone] = useState(false)
  const timers = useRef<number[]>([])

  useEffect(() => {
    // Decide just after mount: reading the session flag and the motion
    // preference is external state, and mounting the cover a tick later keeps
    // it out of the commit's render cascade. A timer, not rAF: some embedded
    // and emulated contexts suspend animation frames entirely.
    const decide = window.setTimeout(() => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
      // ?cover forces the moment for review, bypassing the once-per-session flag.
      const forced = new URLSearchParams(window.location.search).has('cover')
      if (!forced) {
        let seen = true
        try {
          seen = sessionStorage.getItem(SEEN_KEY) === '1'
        } catch {
          seen = true
        }
        if (seen) return
      }
      setShow(true)
      // The CSS fades the cover out at 1.45s; unmount once it is fully gone.
      timers.current.push(
        window.setTimeout(() => setGone(true), 1950),
        window.setTimeout(() => {
          try {
            sessionStorage.setItem(SEEN_KEY, '1')
          } catch {
            // Private mode: the cover simply plays again next load.
          }
        }, 1950),
      )
    }, 0)
    return () => {
      window.clearTimeout(decide)
      timers.current.forEach((id) => window.clearTimeout(id))
      timers.current = []
    }
  }, [])

  if (!show || gone) return null

  return (
    <div aria-hidden="true" className="cover fixed inset-0 z-50 flex items-center justify-center bg-paper">
      <div className="px-6 text-center">
        <p className="coverWord text-[clamp(2rem,6vw,3.5rem)] font-bold uppercase leading-none tracking-tight">
          Kai Productions
        </p>
        <span className="coverRule mx-auto mt-5 block h-px w-44 bg-ink sm:w-56" />
      </div>
    </div>
  )
}

export default Cover