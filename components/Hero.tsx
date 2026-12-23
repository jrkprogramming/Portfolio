import React from 'react'
import { Cursor, useTypewriter } from 'react-simple-typewriter'
import BackgroundCircles from './BackgroundCircles'
import Link from 'next/link'
import { focusIdeaForm } from './focusIdeaForm'

type Props = {}

function Hero({}: Props) {
  // Business-facing typewriter words: this page is customer-facing (QR code
  // on business cards), so the hero speaks to visitors, not to a resume.
  const [text] = useTypewriter({
    words: ['We build apps', 'For people and businesses', 'Tell us your idea'],
    loop: true,
    delaySpeed: 2000,
  })

  return (
    <div className="flex flex-col items-center justify-center h-screen space-y-8 overflow-hidden text-center">
      <BackgroundCircles />
      <div className="z-20">
        <h2 className="text-sm uppercase text-gray-400 pb-2 tracking-[15px]">
          Kai Productions
        </h2>
        <h1>
          {/* Responsive size + tighter padding keep the longest word readable at 375px. */}
          <span className="px-4 text-4xl font-semibold sm:text-5xl lg:text-6xl">
            {text}
            <Cursor cursorColor="#F7AB0A" />
          </span>
        </h1>
        <p className="mt-4 mx-auto max-w-md text-gray-400">
          A small software studio designing and shipping mobile-first apps — from plant care to
          music.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link href="#ideas">
            <a onClick={focusIdeaForm} className="ctaButton">
              Tell us your idea
            </a>
          </Link>
          <Link href="#apps">
            <a className="heroButton">See our apps</a>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Hero