import { motion } from 'framer-motion'
import { focusIdeaForm } from './focusIdeaForm'

function Header({ onIdea }: { onIdea: () => void }) {
  return (
    <header className="sticky top-0 z-30 border-b border-white/5 bg-black/85 backdrop-blur">
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8"
      >
        <a href="#hero" className="focusRing rounded py-2 text-sm font-bold uppercase tracking-widest sm:text-lg">
          <span className="text-[#F7AB0A]">Kai</span> Productions
        </a>
        <nav aria-label="Page sections" className="flex items-center gap-5 text-sm sm:gap-6">
          <a href="#about" className="navLink hidden sm:inline-block">
            About
          </a>
          <a href="#apps" className="navLink">
            Apps
          </a>
          <a
            href="#ideas"
            onClick={() => {
              onIdea()
              focusIdeaForm()
            }}
            className="navLink"
          >
            Your idea
          </a>
        </nav>
      </motion.div>
    </header>
  )
}

export default Header
