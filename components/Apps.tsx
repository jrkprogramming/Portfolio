import { APPS, type AppEntry, type AppStatus } from '../data/apps'
import { focusIdeaForm } from './focusIdeaForm'
import Phone from './Phone'

const STATUS: Record<AppStatus, string> = {
  live: 'Live now',
  beta: 'Private beta',
  pilot: 'Client pilot',
}

type DemoProps = { app: AppEntry; onDemo: (name: string) => void; className: string }

function AppLink({ app, onDemo, className }: DemoProps) {
  if (app.status === 'live' && app.url) {
    return (
      <a href={app.url} target="_blank" rel="noopener noreferrer" className={className}>
        Try it<span className="sr-only"> ({app.name}, opens in a new tab)</span>
      </a>
    )
  }
  return (
    <a
      href="#ideas"
      onClick={() => {
        onDemo(app.name)
        focusIdeaForm()
      }}
      className={className}
    >
      Request a demo<span className="sr-only"> of {app.name}</span>
    </a>
  )
}

function Featured({ app, flip, onDemo }: { app: AppEntry; flip: boolean; onDemo: (name: string) => void }) {
  const [front, back] = app.screens
  return (
    <article
      style={{ backgroundColor: app.tone }}
      className="grid overflow-hidden rounded-3xl md:min-h-[540px] md:grid-cols-2"
    >
      <div className={`flex flex-col justify-center p-7 sm:p-10 lg:p-14 ${flip ? 'md:order-2' : ''}`}>
        <p className="font-semibold text-white/85">
          {app.name}, {STATUS[app.status].toLowerCase()}
        </p>
        <h3 className="mt-2 text-4xl font-bold leading-[1.05] tracking-tight lg:text-5xl">{app.headline}</h3>
        <dl className="mt-7 max-w-md space-y-5">
          <div>
            <dt className="font-semibold">The problem</dt>
            <dd className="mt-1 text-white/85">{app.featured?.problem}</dd>
          </div>
          <div>
            <dt className="font-semibold">What we built</dt>
            <dd className="mt-1 text-white/85">{app.description}</dd>
          </div>
        </dl>
        <AppLink app={app} onDemo={onDemo} className="lightButton mt-8 self-start" />
      </div>
      <div className="relative h-[88vw] max-h-[460px] md:h-auto md:max-h-none">
        <Phone
          screen={back}
          sizes="(min-width: 768px) 250px, 45vw"
          className="absolute right-[7%] top-[20%] w-[44%] max-w-[250px] md:top-[24%]"
        />
        <Phone
          screen={front}
          sizes="(min-width: 768px) 270px, 50vw"
          className="absolute left-[7%] top-[4%] w-[49%] max-w-[270px] md:top-[10%]"
        />
      </div>
    </article>
  )
}

function Tile({ app, onDemo }: { app: AppEntry; onDemo: (name: string) => void }) {
  return (
    <li className="flex flex-col">
      <div style={{ backgroundColor: app.tone }} className="relative h-80 overflow-hidden rounded-3xl">
        <Phone screen={app.screens[0]} sizes="220px" className="absolute inset-x-0 top-9 mx-auto w-[220px]" />
      </div>
      <h3 className="mt-5 text-2xl font-bold tracking-tight">{app.headline}</h3>
      <p className="mt-2 text-gray-300">{app.description}</p>
      <p className="mb-3 mt-2 text-gray-400">
        {app.name}, {STATUS[app.status].toLowerCase()}
      </p>
      <AppLink app={app} onDemo={onDemo} className="textLink mt-auto self-start" />
    </li>
  )
}

function Apps({ onDemo }: { onDemo: (name: string) => void }) {
  const featured = APPS.filter((app) => app.featured)
  const rest = APPS.filter((app) => !app.featured)
  return (
    <div className="mx-auto max-w-7xl px-5 pb-20 pt-20 sm:px-8 sm:pt-28">
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-3">
        <h2 className="sectionTitle">Apps we’ve built</h2>
        <p className="text-gray-400">Screens show sample data.</p>
      </div>

      <div className="mt-10 space-y-6">
        {featured.map((app, index) => (
          <Featured key={app.name} app={app} flip={index % 2 === 1} onDemo={onDemo} />
        ))}
      </div>

      <ul className="mt-14 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {rest
          .filter((app) => app.screens.length > 0)
          .map((app) => (
            <Tile key={app.name} app={app} onDemo={onDemo} />
          ))}
      </ul>

      {rest
        .filter((app) => app.screens.length === 0)
        .map((app) => (
          <div
            key={app.name}
            className="mt-14 flex flex-col gap-4 border-t border-white/15 pt-8 md:flex-row md:items-center md:justify-between md:gap-10"
          >
            <div>
              <h3 className="text-2xl font-bold tracking-tight">{app.headline}</h3>
              <p className="mt-2 text-gray-300">
                {app.name}, {STATUS[app.status].toLowerCase()}. {app.description}
              </p>
            </div>
            <AppLink app={app} onDemo={onDemo} className="textLink shrink-0 self-start md:self-center" />
          </div>
        ))}
    </div>
  )
}

export default Apps
