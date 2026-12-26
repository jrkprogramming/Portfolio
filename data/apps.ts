export type AppStatus = 'live' | 'beta' | 'pilot'

export type Screen = {
  /** 780x1688 phone screenshot in /public/apps. Use made-up data, never a real person's. */
  src: string
  alt: string
  /** Short phrase shown under the plate as "FIG. 0N — caption". */
  caption: string
}

export type AppEntry = {
  /** Shown to visitors and saved with demo requests. */
  name: string
  /** What it does for the person using it, in a few words. */
  headline: string
  description: string
  status: AppStatus
  /** Public URL. Only set this, with status 'live', once anyone can open it. */
  url?: string
  /** What fills the app's entry: a list of plates, the first one in front. */
  showcase: {
    problem: string
    screens: Screen[]
    /** Identity colour: the swatch, and the plates strip tinted to about 9% over paper. Use a 6-digit hex. */
    tone: string
  }
}

export const APPS: AppEntry[] = [
  {
    name: 'Groundwork',
    headline: 'Every property, from empty lot to signed lease',
    description:
      'For builders, property managers and real estate investors: one record per property with its budget, receipts, site photos, permits and contracts. Check the size and flood risk of a lot before you buy, and send your accountant the expenses with receipts attached. In English and Spanish.',
    status: 'pilot',
    showcase: {
      problem: 'Receipts ride around in the truck, photos sit on three phones, and the budget is in a spreadsheet only one person understands.',
      screens: [
        { src: '/apps/groundwork-properties.webp', alt: 'Properties in Groundwork, each with its phase, spending and budget', caption: 'Every property, its budget and phase' },
        { src: '/apps/groundwork-lots.webp', alt: 'Lots for sale saved in Groundwork with price, size and checks', caption: 'Lots for sale, with size and flood checks' },
      ],
      tone: '#57483c',
    },
  },
  {
    name: 'Plant Tracker',
    headline: 'Know what to water today',
    description:
      'A daily list of what is thirsty, reminders, plant identification from a photo, a greenhouse the whole household shares, and an AI that answers care questions.',
    status: 'live',
    url: 'https://jrk-plant-tracker.up.railway.app',
    showcase: {
      problem: 'Every plant is on its own schedule, and nobody at home remembers who watered what.',
      screens: [
        { src: '/apps/plant-today.webp', alt: 'Plant Tracker listing the plants that need water today', caption: 'What needs water today' },
        { src: '/apps/plant-detail.webp', alt: 'A Monstera in Plant Tracker with its watering schedule', caption: 'One plant, its schedule and care notes' },
        { src: '/apps/plant-collection.webp', alt: 'The shared greenhouse in Plant Tracker with every plant in the household', caption: 'The greenhouse the whole household shares' },
      ],
      tone: '#14532f',
    },
  },
  {
    name: 'Foodies',
    headline: 'Every recipe, ready to cook',
    description:
      'Save a recipe from a link, cook it step by step with timers, and keep a list of food spots for each city.',
    status: 'beta',
    showcase: {
      problem: 'Recipes end up scattered across bookmarks and screenshots, and none are easy to follow at the stove.',
      screens: [
        { src: '/apps/foodies-kitchen.webp', alt: 'A recipe list in Foodies with ratings and cooking times', caption: 'Every recipe, with ratings and times' },
        { src: '/apps/foodies-shakshuka.webp', alt: 'A shakshuka recipe in Foodies with a Start Cooking button', caption: 'Cook it step by step, timers included' },
        { src: '/apps/foodies-recipe.webp', alt: 'A recipe in Foodies, ready to cook step by step', caption: 'Save a recipe from a link in seconds' },
      ],
      tone: '#8c2f1b',
    },
  },
  {
    name: 'Threads',
    headline: 'Your whole closet on your phone',
    description:
      'Photograph your clothes, browse them like a shop, and save outfits for the days ahead. Follow brands you like and add a new piece to an outfit before you buy it.',
    status: 'beta',
    showcase: {
      problem: 'It is hard to dress well from clothes you forgot you had.',
      screens: [
        { src: '/apps/threads-closet.webp', alt: 'A closet in Threads with shirts, a sweater and a jacket', caption: 'Your closet, photographed and browsable' },
        { src: '/apps/threads-outfits.webp', alt: 'Saved outfits in Threads, each made of four pieces', caption: 'Outfits saved for the days ahead' },
      ],
      tone: '#28407a',
    },
  },
  {
    name: 'jrk-tunes',
    headline: 'All your music in one library',
    description: 'Songs from Apple Music, YouTube Music and SoundCloud together, with playlists that mix all three.',
    status: 'beta',
    showcase: {
      problem: 'Your songs are split across three streaming services, and no playlist can hold all of them.',
      screens: [
        { src: '/apps/tunes-library.webp', alt: 'A music library with songs from three streaming services', caption: 'One library across three services' },
        { src: '/apps/tunes-playlist.webp', alt: 'A playlist called Sunday cooking that mixes three services', caption: 'A playlist that mixes all three' },
      ],
      tone: '#4a2a8c',
    },
  },
  {
    name: 'jrk-books',
    headline: 'Finish the books you start',
    description: 'Log what you read, get a daily page goal, and see your streaks and stats.',
    status: 'beta',
    showcase: {
      problem: 'You start plenty of books, then lose your place and the habit.',
      screens: [
        { src: '/apps/books-today.webp', alt: 'A reading tracker showing pages left to read today', caption: "Today's pages, and the streak" },
        { src: '/apps/books-library.webp', alt: 'A shelf of twelve books with reading progress', caption: 'The shelf, with progress on every book' },
      ],
      tone: '#855510',
    },
  },
  {
    name: 'jrk-finance',
    headline: 'See your whole net worth',
    description: 'Investments, cash and debts in one place, with read-only links to brokerages.',
    status: 'beta',
    showcase: {
      problem: 'Checking how you are doing means signing in to every bank and brokerage one by one.',
      screens: [
        { src: '/apps/finance-overview.webp', alt: 'A net worth overview with investments and cash', caption: 'Net worth: investments, cash and debts' },
        { src: '/apps/finance-chart.webp', alt: 'A chart of net worth rising over six months', caption: 'Six months, one line' },
      ],
      tone: '#0f5e63',
    },
  },
]
