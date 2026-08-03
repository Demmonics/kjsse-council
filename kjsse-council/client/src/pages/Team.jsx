import { teamMembers } from '../data/content'
import TeamCard from '../components/TeamCard'

export default function Team() {
  return (
    <div className="mx-auto max-w-6xl px-6 pb-20 pt-36 md:px-10">
      <div className="mb-12 text-center">
        <p className="font-sans text-xs font-semibold uppercase tracking-[0.3em] text-council-red">
          The Council
        </p>
        <h1 className="mt-3 font-serif text-3xl font-bold text-council-dark md:text-4xl">
          Meet the Team
        </h1>
        <p className="mx-auto mt-4 max-w-xl font-sans text-sm text-gray-600">
          Select a member to read their profile.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 md:grid-cols-4">
        {teamMembers.map((member) => (
          <TeamCard key={member.id} member={member} />
        ))}
      </div>
    </div>
  )
}
