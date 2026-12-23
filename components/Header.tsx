import React from 'react'
import { SocialIcon } from 'react-social-icons'
import { motion } from 'framer-motion'
import Link from 'next/link'

type Props = {}

function Header({}: Props) {
  return (
    <header className="sticky top-0 z-20 flex items-center justify-between mx-auto max-w-7xl px-4 py-3 xl:px-0">
      <motion.div
        initial={{ x: -40, opacity: 0, scale: 0.9 }}
        animate={{ x: 0, opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="flex flex-row items-center"
      >
        {/* Wordmark doubles as back-to-top. */}
        <Link href="#hero">
          <a className="text-lg font-bold uppercase tracking-widest">
            <span className="text-[#F7AB0A]">Kai</span>{' '}
            <span className="text-white">Productions</span>
          </a>
        </Link>

        {/* Section shortcuts, desktop only; hero CTAs cover mobile. */}
        <nav
          aria-label="Page sections"
          className="hidden items-center space-x-6 pl-8 text-sm text-gray-300 sm:flex"
        >
          <Link href="#apps">
            <a className="inline-block py-1 uppercase tracking-wider transition-colors hover:text-[#F7AB0A]">
              Apps
            </a>
          </Link>
          <Link href="#ideas">
            <a className="inline-block py-1 uppercase tracking-wider transition-colors hover:text-[#F7AB0A]">
              Ideas
            </a>
          </Link>
        </nav>
      </motion.div>

      <motion.div
        initial={{ x: 40, opacity: 0, scale: 0.9 }}
        animate={{ x: 0, opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="flex flex-row items-center text-gray-300"
      >
        {/* Social Icons — sized to 28px so links clear the WCAG 2.2 24x24 minimum. */}
        <SocialIcon
          url="https://github.com/jrkprogramming"
          fgColor="gray"
          bgColor="transparent"
          style={{ height: 28, width: 28 }}
        />
        <SocialIcon
          url="https://linkedin.com/in/joserafaelkaibigan"
          fgColor="gray"
          bgColor="transparent"
          style={{ height: 28, width: 28 }}
        />
      </motion.div>
    </header>
  )
}

export default Header