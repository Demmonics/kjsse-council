import { Link } from 'react-router-dom'
import { events } from '../data/content'
import EventCard from '../components/EventCard'

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="flex min-h-[90vh] flex-col items-center justify-center bg-council-dark px-6 text-center">
        <p className="font-sans text-xs uppercase tracking-[0.3em] text-gray-300">
          K. J. Somaiya School of Engineering
        </p>
        <h1 className="mt-6 max-w-4xl font-serif text-4xl font-bold leading-tight text-white sm:text-5xl md:text-6xl">
          WELCOME TO KJSSE STUDENTS COUNCIL
        </h1>
        <p className="mt-6 max-w-xl font-sans text-base leading-relaxed text-gray-300">
          The elected body representing every student of the institute &mdash;
          organizing the events, forums, and initiatives that shape campus
          life.
        </p>
        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <Link
            to="/register"
            className="bg-council-red px-8 py-3 font-sans text-sm font-semibold uppercase tracking-wider text-white transition-opacity hover:opacity-90"
          >
            Explore Events
          </Link>
          <a
            href="#mission"
            className="border border-white px-8 py-3 font-sans text-sm font-semibold uppercase tracking-wider text-white transition-colors hover:bg-white hover:text-council-dark"
          >
            Our Mission
          </a>
        </div>
      </section>

      {/* Trending events */}
      <section className="bg-council-bg px-6 py-20 md:px-10">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <p className="font-sans text-xs font-semibold uppercase tracking-[0.3em] text-council-red">
              What&rsquo;s On
            </p>
            <h2 className="mt-3 font-serif text-3xl font-bold text-council-dark md:text-4xl">
              Trending Events
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {events.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        </div>
      </section>

      {/* Mission */}
      <section id="mission" className="border-t border-black/10 bg-white px-6 py-20 md:px-10">
        <div className="mx-auto max-w-3xl text-center">
          <p className="font-sans text-xs font-semibold uppercase tracking-[0.3em] text-council-red">
            Our Mission
          </p>
          <h2 className="mt-3 font-serif text-3xl font-bold text-council-dark">
            Governance, in service of the student body
          </h2>
          <p className="mt-6 font-sans text-base leading-relaxed text-gray-600">
            The council exists to represent student interests to the
            administration, allocate resources fairly across departments and
            clubs, and organize the events that define the college
            experience &mdash; from technical symposia to cultural nights.
          </p>
        </div>
      </section>
    </div>
  )
}
