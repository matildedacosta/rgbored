import type { NavLink as NavLinkType } from '../../constants/navigation'

type NavLinkProps = {
  link: NavLinkType
  className?: string
  onClick?: () => void
}

function NavLink({ link, className = '', onClick }: NavLinkProps) {
  return (
    <a
      href={link.href}
      onClick={onClick}
      className={`rounded-xl px-3 py-1 font-heading tracking-widest text-black transition-colors hover:bg-primary-light ${className}`}
    >
      {link.label}
    </a>
  )
}

export default NavLink
