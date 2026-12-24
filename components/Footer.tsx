import { SocialIcon } from 'react-social-icons'
import Logo from './Logo'

const icon = { height: 44, width: 44 }

function Footer() {
  return (
    <footer className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 py-10 text-gray-300 sm:flex-row sm:px-8">
      <Logo />
      <div className="flex items-center gap-2">
        <SocialIcon
          url="https://github.com/jrkprogramming"
          aria-label="GitHub"
          fgColor="#d1d5db"
          bgColor="transparent"
          style={icon}
        />
        <SocialIcon
          url="https://linkedin.com/in/joserafaelkaibigan"
          aria-label="LinkedIn"
          fgColor="#d1d5db"
          bgColor="transparent"
          style={icon}
        />
        <a href="#hero" className="navLink ml-2">
          Back to top
        </a>
      </div>
    </footer>
  )
}

export default Footer
