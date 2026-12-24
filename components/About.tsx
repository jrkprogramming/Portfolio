import { motion } from 'framer-motion'

function About() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1.5 }}
      className="mx-auto flex max-w-4xl flex-col items-center px-6 py-28 text-center sm:min-h-screen sm:justify-center"
    >
      <h2 className="sectionLabel">About</h2>
      <p className="mt-8 text-3xl font-semibold md:text-4xl">
        Apps that feel <span className="underline decoration-[#F7AB0A] underline-offset-4">personal</span>
      </p>
      <p className="mt-8 text-lg leading-relaxed text-gray-300">
        Kai Productions designs, builds and runs web apps that work well on a phone. We started with
        things we wanted ourselves, like plant care, music, reading and money. Now we build for other
        people and their businesses too.
      </p>
      <p className="mt-10 text-sm text-gray-400">
        Built by <span className="font-semibold text-[#F7AB0A]">JRK</span>, software engineer and
        product builder
      </p>
    </motion.div>
  )
}

export default About
