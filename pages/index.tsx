import { useState } from 'react'
import type { NextPage } from 'next'
import Head from 'next/head'
import Header from '../components/Header'
import Hero from '../components/Hero'
import About from '../components/About'
import Apps from '../components/Apps'
import IdeaForm from '../components/IdeaForm'
import Footer from '../components/Footer'

const DESCRIPTION =
  'Kai Productions is a small software studio that builds apps for people and businesses. See what we have made and tell us about the app you have in mind.'

const Home: NextPage = () => {
  // Which app card sent the visitor to the form, if any.
  const [demoApp, setDemoApp] = useState('')

  return (
    // Proximity, not mandatory: the apps and form are taller than a phone
    // screen, and mandatory snapping fights people scrolling through them.
    <div className="z-0 h-dvh snap-y snap-proximity overflow-x-hidden overflow-y-scroll scroll-smooth bg-black text-white scrollbar-hide motion-reduce:scroll-auto">
      <Head>
        <title>Kai Productions | We build apps for people and businesses</title>
        <meta name="description" content={DESCRIPTION} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#000000" />
        <meta property="og:title" content="Kai Productions" />
        <meta property="og:description" content={DESCRIPTION} />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary" />
      </Head>

      <Header onIdea={() => setDemoApp('')} />
      <main>
        <section id="hero" className="snap-start">
          <Hero onIdea={() => setDemoApp('')} />
        </section>
        <section id="about" className="snap-start">
          <About />
        </section>
        <section id="apps" className="snap-start">
          <Apps onDemo={setDemoApp} />
        </section>
        <section id="ideas" className="snap-start">
          <IdeaForm demoApp={demoApp} onClearDemo={() => setDemoApp('')} />
        </section>
      </main>
      <Footer />
    </div>
  )
}

export default Home
