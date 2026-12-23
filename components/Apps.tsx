import React from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { focusIdeaForm } from './focusIdeaForm'

type Props = {}

type AppStatus = 'beta' | 'development'

type App = {
  name: string
  description: string
  stack: string
  status: AppStatus
}

// Honest statuses only: no "Live" badge exists until a verified public demo
// URL is supplied for an app. Until then every card routes to the idea form.
const APPS: App[] = [
  {
    name: 'Plant Tracker',
    description: 'Live plant care app with reminders and plant identification.',
    stack: 'FastAPI · React/TS · Supabase',
    status: 'beta',
  },
  {
    name: 'jrk-tunes',
    description: 'Mobile-first music hub with a DJ set builder.',
    stack: 'FastAPI · React',
    status: 'development',
  },
  {
    name: 'jrk-books',
    description: 'Reading tracker PWA: books, reading log, schedule, stats.',
    stack: 'FastAPI · React',
    status: 'beta',
  },
  {
    name: 'jrk-finance',
    description: 'Personal finance hub: net worth, read-only brokerages, paper trading.',
    stack: 'FastAPI · React',
    status: 'development',
  },
  {
    name: 'Groundwork',
    description: 'Spanish-first construction property records and receipt tracking.',
    stack: '—',
    status: 'development',
  },
  {
    name: 'Foodies',
    description: 'Meal prep and recipe app.',
    stack: '—',
    status: 'development',
  },
]

const STATUS_LABEL: Record<AppStatus, string> = {
  beta: 'Private beta — request a demo',
  development: 'In development',
}

function StatusBadge({ status }: { status: AppStatus }) {
  if (status === 'beta') {
    return (
      <span className="shrink-0 rounded-full border border-[#F7AB0A]/40 bg-[#F7AB0A]/10 px-3 py-1 text-[10px] uppercase tracking-wider text-[#F7AB0A]">
        {STATUS_LABEL.beta}
      </span>
    )
  }
  return (
    <span className="shrink-0 rounded-full border border-zinc-700 bg-zinc-800/60 px-3 py-1 text-[10px] uppercase tracking-wider text-gray-300">
      {STATUS_LABEL.development}
    </span>
  )
}

const Apps = (_props: Props) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 1.5 }}
      className="relative mx-auto max-w-6xl px-6 pt-28 pb-20"
    >
      <div className="text-center">
        <h3 className="uppercase tracking-[20px] text-gray-400 text-2xl">Apps</h3>
        <h4 className="mt-4 text-3xl md:text-4xl font-semibold">
          Things we&#39;ve <span className="underline decoration-[#F7AB0A]">shipped</span>
        </h4>
        <p className="mt-4 mx-auto max-w-xl text-gray-400">
          Real products, real users. Want a private walkthrough of any of them? Ask below.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {APPS.map((app, i) => (
          <motion.article
            key={app.name}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: i * 0.08 }}
            className="flex flex-col rounded-xl border border-zinc-800 bg-zinc-900/60 p-6 transition-colors hover:border-zinc-700"
          >
            <div className="flex items-start justify-between gap-3">
              <h5 className="text-xl font-semibold text-white">{app.name}</h5>
              <StatusBadge status={app.status} />
            </div>
            <p className="mt-3 flex-1 text-gray-300">{app.description}</p>
            <p className="mt-4 text-xs uppercase tracking-wider text-gray-400">{app.stack}</p>
            <Link href="#ideas" className="mt-6">
              <a
                onClick={focusIdeaForm}
                className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-[#F7AB0A]/40 px-5 py-2 text-sm font-semibold text-[#F7AB0A] transition-colors hover:bg-[#F7AB0A]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F7AB0A]/70"
              >
                Request a demo
              </a>
            </Link>
          </motion.article>
        ))}
      </div>

      {/* Skewed gold band, a nod to the original Projects section, kept behind the cards. */}
      <div className="w-full absolute top-[30%] bg-[#F7AB0A]/5 left-0 h-[500px] -skew-y-12 -z-10" />
    </motion.div>
  )
}

export default Apps