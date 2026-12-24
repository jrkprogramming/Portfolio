import Image from 'next/image'
import { motion } from 'framer-motion'
import {
  BookOpenIcon,
  BuildingOffice2Icon,
  FireIcon,
  ChartBarIcon,
  MusicalNoteIcon,
  SparklesIcon,
} from '@heroicons/react/24/outline'
import { APPS, type AppEntry, type AppStatus } from '../data/apps'
import { focusIdeaForm } from './focusIdeaForm'

const ICONS: Record<AppEntry['icon'], typeof BookOpenIcon> = {
  plant: SparklesIcon,
  food: FireIcon,
  building: BuildingOffice2Icon,
  music: MusicalNoteIcon,
  book: BookOpenIcon,
  chart: ChartBarIcon,
}

const STATUS: Record<AppStatus, { label: string; className: string }> = {
  live: { label: 'Live', className: 'border-emerald-400/50 text-emerald-300' },
  beta: { label: 'Private beta', className: 'border-[#F7AB0A]/50 text-[#F7AB0A]' },
  pilot: { label: 'Client pilot', className: 'border-zinc-500 text-gray-200' },
}

function Card({ app, index, onDemo }: { app: AppEntry; index: number; onDemo: (name: string) => void }) {
  const Icon = ICONS[app.icon]
  const status = STATUS[app.status]
  return (
    <motion.li
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: (index % 3) * 0.08 }}
      className="flex flex-col overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950 transition-colors hover:border-zinc-600"
    >
      <div className="relative h-44 overflow-hidden border-b border-zinc-800 bg-gradient-to-br from-[#F7AB0A]/20 via-zinc-950 to-black">
        {app.image ? (
          <Image
            src={app.image}
            alt={`${app.name} screenshot`}
            fill
            sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
            className="object-cover object-top"
          />
        ) : (
          <Icon aria-hidden="true" className="absolute inset-0 m-auto h-14 w-14 text-[#F7AB0A]" />
        )}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-xl font-semibold">{app.name}</h3>
          <span className={`shrink-0 rounded-full border px-3 py-1 text-xs ${status.className}`}>
            {status.label}
          </span>
        </div>
        <p className="mt-3 text-gray-300">{app.description}</p>
        <p className="mb-6 mt-3 text-sm text-gray-400">{app.stack}</p>
        {app.status === 'live' && app.url ? (
          <a href={app.url} target="_blank" rel="noopener noreferrer" className="ctaButton mt-auto">
            Try it<span className="sr-only"> ({app.name}, opens in a new tab)</span>
          </a>
        ) : (
          <a
            href="#ideas"
            onClick={() => {
              onDemo(app.name)
              focusIdeaForm()
            }}
            className="heroButton mt-auto"
          >
            Request a demo<span className="sr-only"> of {app.name}</span>
          </a>
        )}
      </div>
    </motion.li>
  )
}

function Apps({ onDemo }: { onDemo: (name: string) => void }) {
  return (
    <div className="relative isolate overflow-hidden">
      {/* The skewed gold band from the original Projects section. */}
      <div
        aria-hidden="true"
        className="absolute left-0 top-[30%] -z-10 h-[500px] w-full -skew-y-12 bg-[#F7AB0A]/10"
      />
      <div className="mx-auto max-w-6xl px-5 pb-20 pt-24 sm:px-8">
        <div className="text-center">
          <h2 className="sectionLabel">Apps</h2>
          <p className="mt-6 text-3xl font-semibold md:text-4xl">
            What we&#39;re{' '}
            <span className="underline decoration-[#F7AB0A] underline-offset-4">building</span>
          </p>
          <p className="mx-auto mt-4 max-w-xl text-gray-300">
            Open the live one, or ask for a walkthrough of the others.
          </p>
        </div>
        <ul className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {APPS.map((app, index) => (
            <Card key={app.name} app={app} index={index} onDemo={onDemo} />
          ))}
        </ul>
      </div>
    </div>
  )
}

export default Apps
