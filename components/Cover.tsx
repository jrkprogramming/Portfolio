import { useEffect, useRef, useState } from 'react'

const SEEN_KEY = '***'

/**
 * Hides the cover before the first paint for visitors who already saw it or
 * ask for reduced motion. A blocking inline script runs during parse and
 * injects a stylesheet, so those visitors never see the page behind the cover
 * either. It injects a rule instead of touching the div's attributes:
 * mutating a React-managed node before hydration triggers a hydration
 * mismatch warning.
 */
const PREPAINT_HIDE = `(function(){try{if(location.search.indexOf('cover')>-1)return;if(sessionStorage.getItem('kai-cover-seen')==='1'||matchMedia('(prefers-reduced-motion: reduce)').matches){var s=document.createElement('style');s.textContent='#kai-cover{display:none}';document.head.appendChild(s);}}catch(x){}})();`

/**
 * The cover moment, quoted from aicodingdictionary.com: the wordmark alone on
 * paper, a hairline that draws itself, then the page. Once per session, and
 * never for visitors who ask for reduced motion.
 *
 * The cover lives in the server-rendered markup, not behind a client gate: a
 * gate that mounts after hydration paints the main page first and then slams
 * the cover on top, which is the flash JRK caught. The effect below only
 * decides whether the already-painted cover stays or goes.
 */
function Cover() {
  // True on the server and on the first client render so hydration matches
  // the SSR markup; the pre-paint script hides it early for skip-visitors.
  const [visible, setVisible] = useState(true)
  const timers = useRef<number[]>([])

  useEffect(() => {
    const decide = window.setTimeout(() => {
      const forced = window.location.search.indexOf('cover') !== -1
      if (!forced) {
        let seen = true
        try {
          seen = sessionStorage.getItem(SEEN_KEY) === '1'
        } catch {
          seen = true
        }
        if (seen || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
          setVisible(false)
          return
        }
      }
      // Mark the session as having seen the cover at play start, not at play
      // end: a refresh mid-play must not replay it. Private mode just gets
      // the cover again next load.
      try {
        sessionStorage.setItem(SEEN_KEY, '1')
      } catch {
        // Private mode: the cover simply plays again next load.
      }
      // The CSS fades the cover out at 2.5s; unmount once it is fully gone.
      timers.current.push(
        window.setTimeout(() => setVisible(false), 3050),
      )
    }, 0)
    return () => {
      window.clearTimeout(decide)
      timers.current.forEach((id) => window.clearTimeout(id))
      timers.current = []
    }
  }, [])

  if (!visible) return null

  return (
    <>
      <div
        id="kai-cover"
        aria-hidden="true"
        className="cover fixed inset-0 z-50 flex items-center justify-center bg-paper"
      >
        <div className="px-6 text-center">
          <p className="coverWord text-[clamp(2rem,6vw,3.5rem)] font-bold uppercase leading-none tracking-tight">
            Kai Productions
          </p>
          <span className="coverRule mx-auto mt-5 block h-px w-44 bg-ink sm:w-56" />
        </div>
      </div>
      <script dangerouslySetInnerHTML={{ __html: PREPAINT_HIDE }} />
    </>
  )
}

export default Cover