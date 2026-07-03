import { useState } from 'react'
import { Link } from 'react-router-dom'

interface NavItem {
  label: string
  href: string
  isPill?: boolean
}

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const navItems: NavItem[] = [
    { label: 'Vocab', href: '/vocab', isPill: true },
    { label: 'Idioms', href: '/idioms', isPill: true },
    { label: 'Speaking', href: '/speaking' },
    { label: 'Writing', href: '/writing' },
  ]

  return (
    <nav className="sticky top-0 z-[9999] w-full border-b border-gray-100 bg-white/90 backdrop-blur-md shadow-sm">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          <div className="flex-shrink-0">
            <Link
              to="/"
              className="text-2xl font-black tracking-tight text-[#38153c] transition-transform hover:scale-105 inline-block"
            >
              Jems <span className="text-[#6a4c93]">Cards</span>
            </Link>
          </div>

          <div className="hidden md:flex md:items-center md:space-x-6">
            {navItems.map((item) => (
              <Link
                key={item.label}
                to={item.href}
                className={`text-sm font-bold tracking-wide transition-all duration-200 ${
                  item.isPill
                    ? 'rounded-full bg-[#6a4c93]/10 px-4 py-2 text-[#6a4c93] hover:bg-[#6a4c93] hover:text-white hover:shadow-md hover:shadow-[#6a4c93]/20'
                    : 'text-[#2c2a4a] hover:text-[#6a4c93] px-3 py-2 border-b-2 border-transparent hover:border-[#6a4c93]'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              type="button"
              className="inline-flex items-center justify-center rounded-md p-2 text-[#2c2a4a] hover:bg-gray-100 hover:text-[#6a4c93] focus:outline-none transition-colors"
              aria-controls="mobile-menu"
              aria-expanded={isOpen}
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? (
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      <div
        className={`md:hidden transition-all duration-300 ease-in-out ${
          isOpen ? 'max-h-screen opacity-100 border-t border-gray-100 bg-white' : 'max-h-0 opacity-0 overflow-hidden'
        }`}
        id="mobile-menu"
      >
        <div className="space-y-2 px-4 py-4 sm:px-6">
          {navItems.map((item) => (
            <Link
              key={item.label}
              to={item.href}
              onClick={() => setIsOpen(false)}
              className={`block text-base font-bold transition-all duration-200 ${
                item.isPill
                  ? 'rounded-lg bg-[#6a4c93]/10 px-4 py-2.5 text-[#6a4c93] hover:bg-[#6a4c93] hover:text-white'
                  : 'rounded-lg px-4 py-2.5 text-[#2c2a4a] hover:bg-gray-50 hover:text-[#6a4c93]'
              }`}
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  )
}

export default Navbar
