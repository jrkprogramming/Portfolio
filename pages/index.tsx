import { useState } from 'react'
import type { NextPage } from 'next'
import Head from 'next/head'
import Header from '../components/Header'
import Hero from '../components/Hero'
import About from '../components/About'
import Apps from '../components/Apps'
import IdeaForm from '../components/IdeaForm'
import Footer from '../components/Footer'
import Cover from '../components/Cover'

const DESCRIPTION =
  'Kai Productions is a software studio that builds apps for people and businesses, with AI where it saves real work. See what we have made and tell us about the app you have in mind.'

// Set in next.config.js. Link previews need full addresses.
const SITE_URL = process.env.SITE_URL

const Home: NextPage = () => {
  // Which app card sent the visitor to the form, if any.
  const [demoApp, setDemoApp] = useState('')

  return (
    <>
      <Head>
        <title>Kai Productions | We build apps for people and businesses</title>
        <meta name="description" content={DESCRIPTION} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#EAEAE8" />
        <link rel="icon" href="/favicon.ico" sizes="32x32" />
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <meta property="og:title" content="We build the things you wish existed." />
        <meta property="og:site_name" content="Kai Productions" />
        <meta property="og:url" content={SITE_URL} />
        <meta property="og:image" content={`${SITE_URL}/og.png`} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content="Kai Productions, with three of our apps on phones" />
        <meta property="og:description" content={DESCRIPTION} />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
      </Head>

      <Cover />
      <Header onIdea={() => setDemoApp('')} />
      <main>
        <section id="hero">
          <Hero onIdea={() => setDemoApp('')} />
        </section>
        <section id="apps">
          <Apps onDemo={setDemoApp} />
        </section>
        <section id="about">
          <About />
        </section>
        <section id="ideas">
          <IdeaForm demoApp={demoApp} onClearDemo={() => setDemoApp('')} />
        </section>
      </main>
      <Footer />
    </>
  )
}

export default Home
