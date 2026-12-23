import type { NextPage } from 'next'
import Head from 'next/head'
import Link from 'next/link'
import { ChevronUpIcon } from '@heroicons/react/24/solid'
import Header from '../components/Header'
import Hero from '../components/Hero'
import About from '../components/About'
import Apps from '../components/Apps'
import IdeaForm from '../components/IdeaForm'

const Home: NextPage = () => {
  return (
    <div className="bg-black text-white h-screen snap-y snap-mandatory overflow-scroll z-0 scrollbar-hide">
      <Head>
        <title>Kai Productions — We build apps for people and businesses</title>
        <meta
          name="description"
          content="Kai Productions is a small software studio designing and shipping mobile-first web apps. See what we have built and tell us about the app you have in mind."
        />
        <meta property="og:title" content="Kai Productions" />
        <meta
          property="og:description"
          content="A small software studio shipping mobile-first web apps. See what we have built and tell us about the app you have in mind."
        />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary" />
      </Head>

      <Header />

      <section id="hero" className="snap-start">
        <Hero />
      </section>

      <section id="about" className="snap-center">
        <About />
      </section>

      <section id="apps" className="snap-start scroll-mt-16">
        <Apps />
      </section>

      <section id="ideas" className="snap-start scroll-mt-16">
        <IdeaForm />
      </section>

      <Link href="#hero">
        <a aria-label="Back to top" className="sticky w-full cursor-pointer bottom-5 group block">
          <div className="flex items-center justify-center">
            <span className="rounded-full w-11 h-11 border border-zinc-700 bg-zinc-900/80 flex items-center justify-center text-gray-400 transition-colors group-hover:border-[#F7AB0A]/60 group-hover:text-[#F7AB0A]">
              <ChevronUpIcon className="h-5 w-5" aria-hidden="true" />
            </span>
          </div>
        </a>
      </Link>
    </div>
  )
}

export default Home