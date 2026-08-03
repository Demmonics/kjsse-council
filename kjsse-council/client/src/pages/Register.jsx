import { useEffect, useState } from 'react'
import { ExternalLink } from 'lucide-react'
import { events } from '../data/content'
import { useStore } from '../store/useStore'

export default function Register() {
  const selectedEvent = useStore((s) => s.selectedEvent)

  const [eventId, setEventId] = useState(selectedEvent?.id || events[0].id)

  useEffect(() => {
    if (selectedEvent) setEventId(selectedEvent.id)
  }, [selectedEvent])

  const event = events.find((e) => e.id === eventId)

  return (
    <div className="mx-auto max-w-2xl px-6 pb-20 pt-36 md:px-10">
      <div className="mb-10 text-center">
        <p className="font-sans text-xs font-semibold uppercase tracking-[0.3em] text-council-red">
          Event Registration
        </p>
        <h1 className="mt-3 font-serif text-3xl font-bold text-council-dark md:text-4xl">
          Register for an Event
        </h1>
        <p className="mx-auto mt-4 max-w-md font-sans text-sm text-gray-600">
          Pick an event below. Registration is handled through a short
          Google Form — it opens in a new tab.
        </p>
      </div>

      <div className="border border-black/10 bg-white p-8 shadow-sm">
        <label className="block font-sans text-xs font-semibold uppercase tracking-wider text-council-dark">
          Select Event
        </label>
        <select
          value={eventId}
          onChange={(e) => setEventId(e.target.value)}
          className="mt-2 w-full border border-black/20 bg-white px-4 py-3 font-sans text-sm focus:border-council-red focus:outline-none"
        >
          {events.map((e) => (
            <option key={e.id} value={e.id}>
              {e.title}
            </option>
          ))}
        </select>

        <div className="mt-6 border border-black/10 bg-council-bg p-6">
          <p className="font-sans text-[11px] font-semibold uppercase tracking-wider text-council-red">
            {event.category}
          </p>
          <h2 className="mt-1 font-serif text-xl font-bold text-council-dark">
            {event.title}
          </h2>
          <p className="mt-2 font-sans text-sm leading-relaxed text-gray-600">
            {event.description}
          </p>
        </div>

        <a
          href={event.googleFormUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 flex w-full items-center justify-center gap-2 bg-council-red px-8 py-3 font-sans text-sm font-semibold uppercase tracking-wider text-white transition-opacity hover:opacity-90"
        >
          Open Registration Form
          <ExternalLink size={16} />
        </a>
      </div>
    </div>
  )
}
