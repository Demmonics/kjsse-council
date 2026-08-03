import { Link, NavLink } from 'react-router-dom'

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/team', label: 'Team' },
  { to: '/register', label: 'Register' },
]

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-black/10 bg-council-bg/95 backdrop-blur-sm">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 md:px-10">
        <Link
          to="/"
          className="font-serif text-lg font-semibold tracking-wide text-council-dark md:text-xl"
        >
          KJSSE Students Council
        </Link>
        <ul className="flex items-center gap-6 font-sans text-sm uppercase tracking-wider text-council-dark md:gap-10">
          {navLinks.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                className={({ isActive }) =>
                  `pb-1 transition-colors hover:text-council-red ${
                    isActive
                      ? 'border-b-2 border-council-red text-council-red'
                      : 'border-b-2 border-transparent'
                  }`
                }
              >
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
