import '../styles/globals.css'
import type { AppProps } from 'next/app'
import { Familjen_Grotesk } from 'next/font/google'

const font = Familjen_Grotesk({ subsets: ['latin'], variable: '--font-kai' })

export default function MyApp({ Component, pageProps }: AppProps) {
  return (
    <div className={`${font.variable} font-sans`}>
      <Component {...pageProps} />
    </div>
  )
}
