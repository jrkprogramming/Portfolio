import { APPS, type AppEntry, type AppStatus } from '../data/apps'
import { pad2 } from '../lib/plates'
import { focusIdeaForm } from './focusIdeaForm'
import Plates from './Plates'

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

type EntryProps = {
  app: AppEntry
  index: number
  onDemo: (name: string) => void
}

function Entry({ app, index, onDemo }: EntryProps) {
  const { problem, screens, tone } = app.showcase
  const live = app.status === 'live' && app.url
  return (
    <article className="border-t border-rule py-12 sm:py-16">
      <div className="grid gap-x-12 gap-y-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div>
          <p className="monoLabel flex flex-wrap items-center gap-x-4 gap-y-2">
            <span>{pad2(index + 1)}</span>
            <span aria-hidden="true" className="inline-block h-2.5 w-2.5" style={{ backgroundColor: tone }} />
            <span className="rounded-full border border-rule px-3 py-1">{STATUS[app.status]}</span>
          </p>
          <h3 className="mt-5 text-3xl font-bold leading-[1.05] tracking-tight sm:text-4xl lg:text-[2.75rem]">{app.name}</h3>
          <p className="mt-3 max-w-xl text-lg text-inksoft sm:text-xl [text-wrap:balance]">{app.headline}</p>
        </div>

        <div>
          <dl className="max-w-xl space-y-6">
            <div>
              <dt className="monoLabel">The problem</dt>
              <dd className="mt-2">{problem}</dd>
            </div>
            <div>
              <dt className="monoLabel">What we built</dt>
              <dd className="mt-2">{app.description}</dd>
            </div>
          </dl>
          <AppLink app={app} onDemo={onDemo} className={`${live ? 'ctaButton' : 'heroButton'} mt-8`} />
        </div>
      </div>

      <Plates app={app.name} screens={screens} tone={tone} />
    </article>
  )
}

function Apps({ onDemo }: { onDemo: (name: string) => void }) {
  return (
    <div className="mx-auto max-w-7xl px-5 pb-12 pt-20 sm:px-8 sm:pt-28">
      <p className="monoLabel">{pad2(APPS.length)} Entries — Screens show sample data</p>
      <h2 className="sectionTitle mt-4">Apps we’ve built</h2>

      <div className="mt-10">
        {APPS.map((app, index) => (
          <Entry key={app.name} app={app} index={index} onDemo={onDemo} />
        ))}
      </div>
    </div>
  )
}

export default Apps
