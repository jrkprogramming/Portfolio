import { Cursor, useTypewriter } from 'react-simple-typewriter'
import BackgroundCircles from './BackgroundCircles'
import { focusIdeaForm } from './focusIdeaForm'

function Hero({ onIdea }: { onIdea: () => void }) {
  const [text] = useTypewriter({
    words: ['We build apps', 'For people and businesses', 'Tell us your idea'],
    loop: true,
    delaySpeed: 2000,
  })

  return (
    <div className="relative -mt-16 flex h-svh flex-col items-center justify-center overflow-hidden px-5 text-center">
      <BackgroundCircles />
      <div className="relative z-20">
        <p className="pb-3 pl-[0.5em] text-xs uppercase tracking-[0.5em] text-gray-400 sm:text-sm sm:tracking-[1em]">
          Kai Productions
        </p>
        <h1 className="text-4xl font-semibold sm:text-5xl lg:text-6xl">
          <span className="sr-only">We build apps for people and businesses</span>
          {/* Fixed height, so the page does not jump as the words type. */}
          <span aria-hidden="true" className="flex min-h-[2.3em] items-center justify-center sm:min-h-[1.2em]">
            <span>
              {text}
              <Cursor cursorColor="#F7AB0A" />
            </span>
          </span>
        </h1>
        <p className="mx-auto mt-4 max-w-md text-gray-300">
          A small software studio. Have an app in mind? Tell us about it and we&#39;ll work out how
          to build it with you.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <a
            href="#ideas"
            onClick={() => {
              onIdea()
              focusIdeaForm()
            }}
            className="ctaButton"
          >
            Tell us your idea
          </a>
          <a href="#apps" className="heroButton">
            See our apps
          </a>
        </div>
      </div>
    </div>
  )
}

export default Hero
