import Image from 'next/image'
import type { Screen } from '../data/apps'

type Props = { screen: Pick<Screen, 'src' | 'alt'>; sizes: string; className?: string; eager?: boolean }

/** A phone showing one app screen. Size it with a width class. */
function Phone({ screen, sizes, className = '', eager = false }: Props) {
  return (
    <div className={`phone ${className}`}>
      <Image
        src={screen.src}
        alt={screen.alt}
        width={780}
        height={1688}
        sizes={sizes}
        loading={eager ? 'eager' : 'lazy'}
        className="phoneScreen"
      />
    </div>
  )
}

export default Phone
