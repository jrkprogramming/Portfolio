function About() {
  return (
    <div className="mx-auto grid max-w-7xl gap-6 px-5 pb-24 pt-10 sm:px-8 sm:pb-32 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-16">
      <h2 className="sectionTitle max-w-xl">We build apps we’d want to use ourselves</h2>
      <div className="max-w-xl space-y-5 text-lg text-gray-300 lg:pt-2">
        <p>
          We started with things we wanted in our own lives, like plant care, recipes, music, reading
          and money. Now we build for other people and their businesses too.
        </p>
        <p>
          Everything is designed for a phone first and runs in the browser, so there is nothing to
          download before your customers can try it.
        </p>
        <p className="text-white">Built by JRK, software engineer and product builder.</p>
      </div>
    </div>
  )
}

export default About
