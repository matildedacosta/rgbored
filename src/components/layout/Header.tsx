import { useState } from 'react'
import { PAGE_GUTTER } from '../../constants/layout'
import { NAV_LINKS } from '../../constants/navigation'
import Logo from './Logo'
import NavLink from './NavLink'

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const closeMenu = () => setIsMenuOpen(false)

  return (
    <header className="sticky top-0 z-50 border-b border-black/5 bg-white/90 backdrop-blur">
      <div className={`flex items-center justify-between py-4 ${PAGE_GUTTER}`}>
        <Logo />

        <nav aria-label="Main" className="hidden md:block">
          <ul className="-mr-3 flex gap-4">
            {NAV_LINKS.map((link) => (
              <li key={link.to}>
                <NavLink link={link} className="text-lg" />
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 md:hidden"
          aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          <span
            className={`h-0.5 w-6 bg-black transition-transform ${isMenuOpen ? 'translate-y-2 rotate-45' : ''}`}
          />
          <span className={`h-0.5 w-6 bg-black transition-opacity ${isMenuOpen ? 'opacity-0' : ''}`} />
          <span
            className={`h-0.5 w-6 bg-black transition-transform ${isMenuOpen ? '-translate-y-2 -rotate-45' : ''}`}
          />
        </button>
      </div>

      <nav
        id="mobile-menu"
        aria-label="Mobile"
        className={`border-t border-black/5 md:hidden ${isMenuOpen ? 'block' : 'hidden'}`}
      >
        <ul className="flex flex-col gap-1 px-4.5 py-4">
          {NAV_LINKS.map((link) => (
            <li key={link.to}>
              <NavLink link={link} onClick={closeMenu} className="block text-3xl" />
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}

export default Header
