import { Link } from 'react-router-dom'
import { useStore } from '../store/useStore'

export default function EventCard({ event }) {
  const setSelectedEvent = useStore((s) => s.setSelectedEvent)

  return (
    <div className="group flex flex-col overflow-hidden border border-black/10 bg-white shadow-sm transition-shadow hover:shadow-md">
      <div className="relative h-48 w-full overflow-hidden">
        <img
          src={event.image}
          alt={event.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 bg-council-red px-3 py-1 font-sans text-[11px] font-semibold uppercase tracking-wider text-white">
          {event.category}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-serif text-xl font-bold text-council-dark">
          {event.title}
        </h3>
        <p className="mt-2 flex-1 font-sans text-sm leading-relaxed text-gray-600">
          {event.description}
        </p>
        <div className="mt-4 flex items-center justify-end border-t border-black/10 pt-4">
          <Link
            to="/register"
            onClick={() => setSelectedEvent(event)}
            className="font-sans text-sm font-semibold uppercase tracking-wider text-council-red hover:underline"
          >
            Register &rarr;
          </Link>
        </div>
      </div>
    </div>
  )
}
