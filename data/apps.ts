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
  /** What the AI does, for apps that use a model. Leave it out for apps that don't: rules and search are not AI. */
  ai?: { headline: string; detail: string }
  /** The important features, most useful first. */
  features: { title: string; detail: string }[]
  status: AppStatus
  /** Public URL. Only set this, with status 'live', once anyone can open it. */
  url?: string
  /** What fills the app's entry: a list of plates, the first one in front. */
  showcase: {
    problem: string
    /** Six to eight plates. */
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
      'One shared record per property for builders, property managers and real estate investors. Budget, receipts, site photos, permits and design ideas live together, so anyone on the team can see where a project stands without calling around.',
    ai: {
      headline: 'Snap a receipt. The form fills itself.',
      detail: 'AI reads the store, date, tax and total from a photo, then shows you what it read next to the receipt. You check it and save, and the cost lands on the right property.',
    },
    features: [
      { title: 'Budgets that stay current', detail: 'Spending by property, phase and category, against the plan.' },
      { title: 'A photo timeline', detail: 'Site progress, shot in the app and filed by property.' },
      { title: 'Every document, by type', detail: 'Permits, contracts and plans, easy to find on site.' },
      { title: 'Lots worth buying', detail: 'See the price, size and flood risk before you make an offer.' },
      { title: 'Design boards', detail: 'Photos and notes for the kitchen you are still deciding on.' },
      { title: 'English and Spanish', detail: 'Switch the whole app with one tap.' },
    ],
    status: 'pilot',
    showcase: {
      problem: 'Receipts ride around in the truck, photos sit on three phones, and the budget is in a spreadsheet only one person understands.',
      screens: [
        { src: '/apps/groundwork-dashboard.webp', alt: 'The Groundwork home screen with photos, documents, expenses and reminders', caption: 'The whole business on one screen' },
        { src: '/apps/groundwork-receipt.webp', alt: 'A lumber receipt photo in Groundwork with the store, total, tax and date filled in', caption: 'AI reads the receipt, you check it' },
        { src: '/apps/groundwork-property.webp', alt: 'A house in Groundwork with its phase and budget', caption: 'One property, its phase and budget' },
        { src: '/apps/groundwork-expenses.webp', alt: 'Spending on a property in Groundwork, by category', caption: 'Where the money went' },
        { src: '/apps/groundwork-photos.webp', alt: 'A timeline of construction photos in Groundwork', caption: 'Progress photos, in order' },
        { src: '/apps/groundwork-board.webp', alt: 'A kitchen design board in Groundwork with photos and sticky notes', caption: 'A board for design ideas' },
        { src: '/apps/groundwork-documents.webp', alt: 'Property documents in Groundwork sorted by type', caption: 'Permits and contracts, sorted' },
        { src: '/apps/groundwork-lots.webp', alt: 'Saved lots in Groundwork with price and size', caption: 'Lots you are thinking about buying' },
      ],
      tone: '#57483c',
    },
  },
  {
    name: 'Plant Tracker',
    headline: 'Point your camera at a plant. Know how to keep it alive.',
    description:
      'Plant Tracker names the plant, builds its care plan and tells you what needs water today. Share the greenhouse with everyone at home, and nobody has to ask who watered the fern.',
    ai: {
      headline: 'A plant expert that knows your plants.',
      detail: 'Identify a species from a photo and see how sure the match is. AI fills in the light, water, soil, humidity and toxicity details. Then ask PlantAI anything about that exact plant, with a photo if a leaf looks wrong.',
    },
    features: [
      { title: 'Today’s list', detail: 'What is thirsty now, with reminders so you don’t have to remember.' },
      { title: 'One shared greenhouse', detail: 'The whole household sees who watered, fed or repotted.' },
      { title: 'Care and growth history', detail: 'Every watering, photo and note, plant by plant.' },
      { title: 'QR labels', detail: 'Print one, stick it on the pot, scan it to open the plant.' },
      { title: 'Family trees', detail: 'Follow cuttings back to the plant they came from.' },
      { title: 'Snooze', detail: 'Soil still damp? Push it back a few days.' },
    ],
    status: 'live',
    url: 'https://jrk-plant-tracker.up.railway.app',
    showcase: {
      problem: 'Every plant is on its own schedule, and nobody at home remembers who watered what.',
      screens: [
        { src: '/apps/plant-today.webp', alt: 'Plant Tracker listing the plants that need water today', caption: 'What needs water today' },
        { src: '/apps/plant-identify.webp', alt: 'A plant photo matched to Monstera deliciosa with 94 percent confidence', caption: 'Take a photo, get the species' },
        { src: '/apps/plant-care.webp', alt: 'Care details for a Monstera filled in by AI', caption: 'AI writes the care plan' },
        { src: '/apps/plant-chat.webp', alt: 'A chat with PlantAI about a plant', caption: 'Ask PlantAI about your plant' },
        { src: '/apps/plant-collection.webp', alt: 'A greenhouse of plants in Plant Tracker', caption: 'Your whole greenhouse' },
        { src: '/apps/plant-detail.webp', alt: 'A Monstera in Plant Tracker with its watering schedule', caption: 'One plant, its schedule and history' },
        { src: '/apps/plant-activity.webp', alt: 'Recent care by everyone in a shared greenhouse', caption: 'See who watered what' },
        { src: '/apps/plant-label.webp', alt: 'A printable QR label for a plant', caption: 'A QR label for every pot' },
      ],
      tone: '#14532f',
    },
  },
  {
    name: 'Foodies',
    headline: 'From saved recipe to dinner, with help at the stove',
    description:
      'Bring in a recipe from a link, shop from one list and cook it a step at a time. Then keep the places you love to eat on a map, with your ratings and what to order.',
    ai: {
      headline: 'A sous chef in every recipe.',
      detail: 'Out of guanciale? Ask mid-step and get an answer for the dish you are cooking. When you’re done, AI looks at what you changed and suggests better steps for next time. You choose what to keep.',
    },
    features: [
      { title: 'Cook mode', detail: 'Big steps, built-in timers, and a voice that reads them aloud.' },
      { title: 'Recipes from a link', detail: 'Paste a page and get the ingredients and steps.' },
      { title: 'One grocery list', detail: 'Pick your recipes and servings. The list builds itself.' },
      { title: 'Your food map', detail: 'Every spot you’ve saved, city by city.' },
      { title: 'Ratings that are yours', detail: 'Score each dish and remember what to order.' },
      { title: 'Share with friends', detail: 'See what they cook and where they eat.' },
    ],
    status: 'beta',
    showcase: {
      problem: 'Recipes end up scattered across bookmarks and screenshots, and none are easy to follow at the stove.',
      screens: [
        { src: '/apps/foodies-kitchen.webp', alt: 'A recipe list in Foodies with ratings and cooking times', caption: 'Every recipe, with ratings and times' },
        { src: '/apps/foodies-assistant.webp', alt: 'The Foodies cooking assistant answering a question about swapping bacon', caption: 'Ask the AI sous chef mid-step' },
        { src: '/apps/foodies-cook.webp', alt: 'A cooking step in Foodies with a timer', caption: 'One step at a time, with timers' },
        { src: '/apps/foodies-improve.webp', alt: 'Suggested changes to a recipe after cooking it', caption: 'AI improves the recipe with you' },
        { src: '/apps/foodies-recipe.webp', alt: 'A spaghetti carbonara recipe in Foodies', caption: 'Servings, nutrition and steps' },
        { src: '/apps/foodies-grocery.webp', alt: 'A grocery list built from two recipes', caption: 'Two recipes, one grocery list' },
        { src: '/apps/foodies-places.webp', alt: 'A map of saved restaurants in Foodies', caption: 'Your food spots on a map' },
        { src: '/apps/foodies-place.webp', alt: 'A restaurant in Foodies with ratings and what to order', caption: 'What to order, and what you thought' },
      ],
      tone: '#8c2f1b',
    },
  },
  {
    name: 'Threads',
    headline: 'Your closet, styled like a shop',
    description:
      'Photograph what you own and browse it like an online store. Plan outfits around the forecast, pack for a trip, and try a new piece with your own clothes before you buy it.',
    ai: {
      headline: 'Wrinkled photo in. Studio shot out.',
      detail: 'AI turns a quick snapshot into a clean, steamed flat-lay. You see it beside your original and decide whether to keep it. It runs on our own hardware, so your photos never go to an outside AI service.',
    },
    features: [
      { title: 'Outfit builder', detail: 'Get a look for the weather, hold what you like, swap the rest.' },
      { title: 'Plan the week', detail: 'Outfits on the calendar, next to the forecast.' },
      { title: 'Smart packing', detail: 'Pick the trip and get looks that share pieces.' },
      { title: 'Brands you follow', detail: 'New arrivals, matched with what is in your closet.' },
      { title: 'Already own it?', detail: 'See the similar pieces you have before you spend.' },
      { title: 'Wear stats', detail: 'What you live in, and what never leaves the hanger.' },
    ],
    status: 'beta',
    showcase: {
      problem: 'It is hard to dress well from clothes you forgot you had.',
      screens: [
        { src: '/apps/threads-closet.webp', alt: 'A closet in Threads with sweaters and shirts', caption: 'Your closet, browsable like a shop' },
        { src: '/apps/threads-flatlay.webp', alt: 'A wrinkled shirt photo beside its clean AI flat-lay', caption: 'Snapshot in, AI flat-lay out' },
        { src: '/apps/threads-suggest.webp', alt: 'A suggested outfit in Threads with Hold and Swap buttons', caption: 'A look for the weather. Hold or swap' },
        { src: '/apps/threads-planner.webp', alt: 'Today’s planned outfit in Threads with the forecast', caption: 'Today’s outfit, and the forecast' },
        { src: '/apps/threads-outfits.webp', alt: 'Saved outfits in Threads', caption: 'Outfits that already work' },
        { src: '/apps/threads-shop.webp', alt: 'New pieces from followed brands in Threads', caption: 'New from the brands you follow' },
        { src: '/apps/threads-packing.webp', alt: 'A packing list for a long weekend in Threads', caption: 'Four looks, one packing list' },
        { src: '/apps/threads-stats.webp', alt: 'The most worn pieces in a closet', caption: 'What you really wear' },
      ],
      tone: '#28407a',
    },
  },
  {
    name: 'jrk-tunes',
    headline: 'Three music services. One library.',
    description:
      'Apple Music, YouTube Music and SoundCloud, finally in the same place. Search all three at once, mix them in one playlist, and plan a DJ set from songs you already love.',
    features: [
      { title: 'Search everywhere', detail: 'One search, three services, every version of the song.' },
      { title: 'Playlists without borders', detail: 'A remix from one service next to an album cut from another.' },
      { title: 'Explore', detail: 'New releases and picks based on what you save and play.' },
      { title: 'DJ set planner', detail: 'Tempo, key and energy on one line, with every transition planned.' },
      { title: 'Stage view', detail: 'The next move in big type, with the time left in your slot.' },
      { title: 'Links that get checked', detail: 'Know when a song disappears, and play another copy.' },
    ],
    status: 'beta',
    showcase: {
      problem: 'Your songs are split across three streaming services, and no playlist can hold all of them.',
      screens: [
        { src: '/apps/tunes-library.webp', alt: 'A music library with songs from three streaming services', caption: 'One library across three services' },
        { src: '/apps/tunes-search.webp', alt: 'One search showing songs on Apple Music, YouTube and SoundCloud', caption: 'Search all three at once' },
        { src: '/apps/tunes-explore.webp', alt: 'New releases and recommended songs', caption: 'Picks based on what you play' },
        { src: '/apps/tunes-playlist.webp', alt: 'A playlist called Sunday cooking that mixes three services', caption: 'A playlist that mixes all three' },
        { src: '/apps/tunes-playlists.webp', alt: 'A grid of playlists with colourful covers', caption: 'A playlist for every mood' },
        { src: '/apps/tunes-set.webp', alt: 'A DJ set with tempo, key and planned transitions', caption: 'Plan a DJ set, join by join' },
        { src: '/apps/tunes-stage.webp', alt: 'Stage view showing when to bring in the next song', caption: 'Stage view: the next move, in big type' },
        { src: '/apps/tunes-history.webp', alt: 'The most played songs this month', caption: 'What you had on repeat' },
      ],
      tone: '#4a2a8c',
    },
  },
  {
    name: 'jrk-books',
    headline: 'Finish the books you start',
    description:
      'Pick a finish date and get a page goal for today. Miss a day and the plan adjusts itself. Log a session in seconds, keep the streak going, and look back on a year of reading.',
    features: [
      { title: 'A plan that adapts', detail: 'Fall behind and your pages are spread out again.' },
      { title: 'Log it in seconds', detail: 'Pages, minutes or audiobooks, or just start the timer.' },
      { title: 'Scan to add', detail: 'Point the camera at a barcode, or search by title.' },
      { title: 'Bring your history', detail: 'Import from Goodreads, StoryGraph or Bookmory.' },
      { title: 'Your year in books', detail: 'Goals, streaks, genres, and a map of your reading days.' },
      { title: 'Works offline', detail: 'Read on a plane. It syncs when you land.' },
    ],
    status: 'beta',
    showcase: {
      problem: 'You start plenty of books, then lose your place and the habit.',
      screens: [
        { src: '/apps/books-today.webp', alt: 'A reading tracker showing pages left to read today', caption: 'Today’s pages, and the streak' },
        { src: '/apps/books-schedule.webp', alt: 'A reading schedule that has adjusted after a missed day', caption: 'Miss a day, the plan adjusts' },
        { src: '/apps/books-library.webp', alt: 'A shelf of books with covers and progress', caption: 'The shelf, with progress on every book' },
        { src: '/apps/books-log.webp', alt: 'A sheet for logging pages read', caption: 'Log a session in seconds' },
        { src: '/apps/books-book.webp', alt: 'A book page with progress and finish date', caption: 'One book, one finish date' },
        { src: '/apps/books-notes.webp', alt: 'Notes on a book and its reading log', caption: 'Notes, and every session you logged' },
        { src: '/apps/books-stats.webp', alt: 'A yearly reading goal with 16 of 18 books finished', caption: 'Your year in books' },
        { src: '/apps/books-insights.webp', alt: 'Charts of reading days, genres and ratings', caption: 'Reading days, genres and ratings' },
      ],
      tone: '#855510',
    },
  },
  {
    name: 'jrk-finance',
    headline: 'Your whole net worth, and what today’s news means for it',
    description:
      'Investments, cash, crypto and debts in one number you can trust. Brokerage links are read-only, so the app can look but never move your money. Set goals, watch the trend, and hide every balance with a tap.',
    ai: {
      headline: 'A morning brief about what you own.',
      detail: 'AI reads the week’s headlines and tells you which ones matter, why, and what to watch, with its sources. The brief gets tickers and headlines, not your balances. Have an idea of your own? AI finds the case for it and the case against.',
    },
    features: [
      { title: 'One net worth', detail: 'Every account, updated through read-only links.' },
      { title: 'Limits you set', detail: 'Get a nudge when one stock grows too big.' },
      { title: 'Goals with a date', detail: 'See what it takes each month to get there.' },
      { title: 'Strategy lab', detail: 'Test a trading idea on past prices, with paper money only.' },
      { title: 'Honest results', detail: 'It tells you when a win could be luck.' },
      { title: 'Privacy switch', detail: 'Hide every number before you hand over your phone.' },
    ],
    status: 'beta',
    showcase: {
      problem: 'Checking how you are doing means signing in to every bank and brokerage one by one.',
      screens: [
        { src: '/apps/finance-overview.webp', alt: 'A net worth overview with investments, cash and crypto', caption: 'Everything you own and owe' },
        { src: '/apps/finance-brief.webp', alt: 'A daily AI brief explaining news about the holdings', caption: 'The AI brief on what you own' },
        { src: '/apps/finance-news.webp', alt: 'News about two holdings with what it means and what to watch', caption: 'Why it matters, and what to watch' },
        { src: '/apps/finance-notebook.webp', alt: 'An investment idea with points for and against', caption: 'AI argues both sides of your idea' },
        { src: '/apps/finance-chart.webp', alt: 'A chart of net worth rising over eight months', caption: 'Eight months, one line' },
        { src: '/apps/finance-goals.webp', alt: 'Savings goals with progress bars', caption: 'Goals, and the pace to reach them' },
        { src: '/apps/finance-lab.webp', alt: 'A backtest result saying luck could explain the gain', caption: 'A strategy test that admits luck' },
        { src: '/apps/finance-private.webp', alt: 'The overview with every balance hidden', caption: 'One tap hides every balance' },
      ],
      tone: '#0f5e63',
    },
  },
]
