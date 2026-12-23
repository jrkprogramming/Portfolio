import React from 'react'
import { motion } from 'framer-motion'

type Props = {}

function About({}: Props) {
  return (
    <motion.div
      // Fade in, same motion language as the rest of the page.
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 1.5 }}
      className="relative flex flex-col items-center justify-center h-screen px-6 mx-auto text-center max-w-4xl"
    >
      <h3 className="absolute top-24 uppercase tracking-[20px] text-gray-400 text-2xl">About</h3>

      <h4 className="text-3xl font-semibold md:text-4xl">
        Apps that feel <span className="underline decoration-[#F7AB0A]">personal</span>
      </h4>

      <p className="mt-8 text-lg text-gray-300">
        Kai Productions is a small software studio. We design and ship mobile-first web apps — plant
        care, music, reading, money — built to scale, built to be used every day, and made with the
        care you would expect from a product built for people you know.
      </p>

      <p className="mt-10 text-xs uppercase tracking-widest text-gray-400">
        Built by <span className="font-semibold text-[#F7AB0A]">JRK</span> · Software engineer &amp;
        product builder
      </p>
    </motion.div>
  )
}

export default About