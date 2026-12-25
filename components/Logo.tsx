/** The K: a stem and a code bracket. Same shape as public/icon.svg. */
export function LogoMark({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M6 6h14v52H6z" />
      <path d="M24 30 48 6h12v6L36 32l24 20v6H48L24 34z" />
    </svg>
  )
}

function Logo() {
  return (
    <span className="flex items-center gap-2.5 whitespace-nowrap text-base font-semibold sm:text-lg">
      <LogoMark className="h-6 w-6 text-[#F7AB0A]" />
      Kai Productions
    </span>
  )
}

export default Logo
