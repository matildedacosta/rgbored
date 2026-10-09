import { PAGE_GUTTER } from '../../constants/layout'
import { NAV_LINKS } from '../../constants/navigation'
import { SOCIAL_LINKS } from '../../constants/socials'
import Logo from './Logo'
import NavLink from './NavLink'

const CURRENT_YEAR = new Date().getFullYear()

function Footer() {
  return (
    <footer className="border-t border-black/5 bg-white">
      <div className={`flex flex-col gap-4 py-6 md:flex-row md:items-center md:justify-between ${PAGE_GUTTER}`}>
        <Logo className="text-xl" />

        <nav aria-label="Footer">
          <ul className="-mx-3 flex flex-wrap gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.to}>
                <NavLink link={link} className="text-base" />
              </li>
            ))}
          </ul>
        </nav>

        <ul className="flex gap-3">
          {SOCIAL_LINKS.map(({ label, href, icon: Icon }) => {
            const isExternal = href.startsWith('http')

            return (
              <li key={label}>
                <a
                  href={href}
                  aria-label={label}
                  className="block text-black transition-colors hover:text-primary-deep"
                  {...(isExternal && { target: '_blank', rel: 'noopener noreferrer' })}
                >
                  <Icon className="h-4 w-4" />
                </a>
              </li>
            )
          })}
        </ul>

        <p className="text-xs text-black/70">&copy; {CURRENT_YEAR} RGBored. All rights reserved.</p>
      </div>
    </footer>
  )
}

export default Footer
