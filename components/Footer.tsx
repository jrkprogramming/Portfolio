import { SocialIcon } from 'react-social-icons'

const icon = { height: 44, width: 44 }

function Footer() {
  return (
    <footer className="border-t border-white/10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 py-8 text-sm text-gray-400 sm:flex-row sm:px-8">
        <p>
          Kai Productions, built by <span className="text-[#F7AB0A]">JRK</span>
        </p>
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
      </div>
    </footer>
  )
}

export default Footer
