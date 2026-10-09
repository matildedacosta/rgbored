import type { ReactNode } from 'react'
import { Link } from 'react-router'

type ButtonVariant = 'outline' | 'filled'

type ButtonProps = {
  variant?: ButtonVariant
  className?: string
  children: ReactNode
} & ({ to: string; href?: never } | { href: string; to?: never })

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  outline: 'border border-primary text-primary hover:bg-primary hover:text-black',
  filled: 'bg-primary-light text-black hover:bg-primary',
}

// Link styled as a button: `to` for pages in the site, `href` for anything else (e.g. mailto)
function Button({ variant = 'filled', className = '', children, to, href }: ButtonProps) {
  const classes = `inline-block rounded-xl px-5 py-2.5 text-base transition-colors ${VARIANT_CLASSES[variant]} ${className}`

  if (to !== undefined) {
    return (
      <Link to={to} className={classes}>
        {children}
      </Link>
    )
  }

  return (
    <a href={href} className={classes}>
      {children}
    </a>
  )
}

export default Button
