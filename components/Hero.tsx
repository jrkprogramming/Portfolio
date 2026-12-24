import { focusIdeaForm } from './focusIdeaForm'
import { LogoMark } from './Logo'
import Phone from './Phone'

const SIZES = '(min-width: 1024px) 310px, (min-width: 640px) 270px, 45vw'

function Hero({ onIdea }: { onIdea: () => void }) {
  return (
    <div className="relative isolate overflow-hidden">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 pt-10 sm:px-8 sm:pt-16 lg:h-[calc(100svh-4rem)] lg:max-h-[min(780px,58vw)] lg:min-h-[600px] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:items-center lg:gap-6 lg:pt-0">
        <div className="relative z-10 lg:pb-16">
          <h1 className="text-balance text-[2.75rem] font-bold leading-[1.02] tracking-tight sm:text-6xl xl:text-7xl">
            <span className="block">Have an app idea?</span>{' '}
            <span className="block">We’ll build it with you.</span>
          </h1>
          <p className="mt-6 max-w-md text-lg text-gray-300">
            Kai Productions is a small software studio. We design, build and run apps for people and
            businesses.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#ideas"
              onClick={() => {
                onIdea()
                focusIdeaForm()
              }}
              className="ctaButton"
            >
              Tell us your idea
            </a>
            <a href="#apps" className="heroButton">
              See our apps
            </a>
          </div>
        </div>

        {/* Three of our apps in front of the K, cropped by the bottom of the section. */}
        <div className="relative h-[80vw] max-h-[560px] lg:h-full lg:max-h-none">
          <LogoMark className="absolute -top-2 left-1/2 -z-10 h-[120%] w-auto max-w-none -translate-x-[46%] text-[#F7AB0A] lg:top-[4%] lg:h-[112%] lg:-translate-x-[42%]" />
          <Phone
            eager
            sizes={SIZES}
            screen={{ src: '/apps/books-today.webp', alt: 'A reading tracker we built' }}
            className="heroPhone absolute left-1/2 top-[20%] ml-[-46%] w-[36%] max-w-[230px] [animation-delay:120ms] lg:top-[30%] lg:w-[41%] lg:max-w-[280px]"
          />
          <Phone
            eager
            sizes={SIZES}
            screen={{ src: '/apps/foodies-recipe.webp', alt: 'Foodies, a recipe app we built' }}
            className="heroPhone absolute right-1/2 top-[20%] mr-[-46%] w-[36%] max-w-[230px] [animation-delay:240ms] lg:top-[30%] lg:w-[41%] lg:max-w-[280px]"
          />
          <Phone
            eager
            sizes={SIZES}
            screen={{ src: '/apps/plant-collection.webp', alt: 'Plant Tracker, a plant care app we built' }}
            className="heroPhone absolute inset-x-0 top-[7%] mx-auto w-[42%] max-w-[270px] lg:top-[12%] lg:w-[48%] lg:max-w-[330px]"
          />
        </div>
      </div>
    </div>
  )
}

export default Hero
