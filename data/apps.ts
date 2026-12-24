export type AppStatus = 'live' | 'beta' | 'pilot'

export type AppEntry = {
  name: string
  description: string
  stack: string
  status: AppStatus
  /** Public URL. Only set this, with status 'live', once anyone can open it. */
  url?: string
  /** Screenshot in /public/apps. Without one the card shows its icon. */
  image?: string
  icon: 'plant' | 'food' | 'building' | 'music' | 'book' | 'chart'
}

export const APPS: AppEntry[] = [
  {
    name: 'Plant Tracker',
    description:
      'Know what to water today. Reminders, plant identification, shared greenhouses and an AI you can ask for care advice.',
    stack: 'React · FastAPI · Supabase',
    status: 'live',
    url: 'https://jrk-plant-tracker.up.railway.app',
    image: '/apps/plant-tracker.webp',
    icon: 'plant',
  },
  {
    name: 'Foodies',
    description:
      'Save recipes from any link, cook step by step with timers, and keep a list of food spots by city.',
    stack: 'React · FastAPI · Supabase',
    status: 'beta',
    icon: 'food',
  },
  {
    name: 'Groundwork',
    description:
      'Property records and receipts for a construction business, in Spanish first, replacing the spreadsheet.',
    stack: 'React · FastAPI · Postgres',
    status: 'pilot',
    icon: 'building',
  },
  {
    name: 'jrk-tunes',
    description: 'One music library across streaming services, with a DJ set builder.',
    stack: 'React · FastAPI',
    status: 'beta',
    icon: 'music',
  },
  {
    name: 'jrk-books',
    description: 'A reading tracker with a log, a schedule and stats.',
    stack: 'React · FastAPI',
    status: 'beta',
    icon: 'book',
  },
  {
    name: 'jrk-finance',
    description: 'Net worth, read-only brokerage accounts and paper trading in one place.',
    stack: 'React · FastAPI',
    status: 'beta',
    icon: 'chart',
  },
]
