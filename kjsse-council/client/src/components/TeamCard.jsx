import { X } from 'lucide-react'
import { useStore } from '../store/useStore'

export default function TeamCard({ member }) {
  const expandedMemberId = useStore((s) => s.expandedMemberId)
  const setExpandedMember = useStore((s) => s.setExpandedMember)
  const isExpanded = expandedMemberId === member.id

  if (isExpanded) {
    return (
      <div className="col-span-full md:col-span-4 flex flex-col overflow-hidden border border-black/10 bg-white shadow-md md:flex-row">
        <div className="h-64 w-full md:h-auto md:w-2/5">
          <img
            src={member.image}
            alt={member.name}
            className="h-full w-full object-cover"
          />
        </div>
        <div className="flex flex-1 flex-col justify-between bg-gray-100 p-8">
          <div>
            <h3 className="font-serif text-2xl font-bold text-council-dark">
              {member.name}
            </h3>
            <p className="mt-1 font-sans text-sm font-semibold uppercase tracking-wider text-council-red">
              {member.role}
            </p>
            <p className="mt-4 font-sans text-sm leading-relaxed text-gray-700">
              {member.bio}
            </p>
          </div>
          <button
            onClick={() => setExpandedMember(member.id)}
            className="mt-6 flex w-fit items-center gap-2 bg-council-dark px-4 py-2 font-sans text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-council-red"
          >
            <X size={14} />
            Close
          </button>
        </div>
      </div>
    )
  }

  return (
    <button
      onClick={() => setExpandedMember(member.id)}
      className="col-span-1 flex flex-col overflow-hidden border border-black/10 bg-white text-left shadow-sm transition-shadow hover:shadow-md"
    >
      <div className="aspect-[3/4] w-full overflow-hidden">
        <img
          src={member.image}
          alt={member.name}
          className="h-full w-full object-cover grayscale transition-all duration-300 hover:grayscale-0"
        />
      </div>
      <div className="bg-council-dark px-3 py-3">
        <p className="font-serif text-sm font-semibold text-white">
          {member.name}
        </p>
        <p className="font-sans text-[11px] uppercase tracking-wider text-gray-300">
          {member.role}
        </p>
      </div>
    </button>
  )
}
