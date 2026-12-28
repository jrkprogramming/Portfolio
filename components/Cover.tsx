import { useEffect, useRef, useState } from 'react'

/**
 * The cover moment, quoted from aicodingdictionary.com: the wordmark alone on
 * paper, a hairline that draws itself, then the page. It plays on every load,
 * at JRK's direction (Dec 28 2026); the once-per-session suppression was my
 * own addition and is gone. Reduced-motion visitors skip it via a CSS media
 * query, and the effect unmounts it after the fade either way.
 *
 * The cover lives in the server-rendered markup, not behind a client gate: a
 * gate that mounts after hydration paints the main page first and then slams
 * the cover on top, which is the flash JRK caught.
 */
function Cover() {
  // True on the server and on the first client render so hydration matches
  // the SSR markup and the cover is present at first paint.
  const [visible, setVisible] = useState(true)
  const timer = useRef(0)

  useEffect(() => {
    const decide = window.setTimeout(() => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        setVisible(false)
        return
      }
      // The CSS fades the cover out at 2.5s; unmount once it is fully gone.
      timer.current = window.setTimeout(() => setVisible(false), 3050)
    }, 0)
    return () => {
      window.clearTimeout(decide)
      window.clearTimeout(timer.current)
    }
  }, [])

  if (!visible) return null

  return (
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
  )
}

export default Cover