import { focusIdeaForm } from './focusIdeaForm'
import Logo from './Logo'

function Header({ onIdea }: { onIdea: () => void }) {
  return (
    <header className="sticky top-0 z-30 border-b border-rule bg-paper/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
        <a href="#hero" className="focusRing rounded py-2">
          <Logo />
        </a>
        <nav aria-label="Page sections" className="flex items-center gap-5 sm:gap-7">
          <a href="#apps" className="navLink">
            What we build
          </a>
          <a href="#about" className="navLink hidden sm:inline-block">
            About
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
      </div>
    </header>
  )
}

export default Header
