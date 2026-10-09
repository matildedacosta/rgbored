import { NAV_LINKS } from '../../constants/navigation'
import Logo from './Logo'

const CURRENT_YEAR = new Date().getFullYear()

function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-12 md:flex-row md:items-center md:justify-between">
        <Logo />

        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-6">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="font-heading text-lg tracking-widest text-white transition-colors hover:text-primary"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <p className="text-sm text-white/60">&copy; {CURRENT_YEAR} RGBored. All rights reserved.</p>
      </div>
    </footer>
  )
}

export default Footer
