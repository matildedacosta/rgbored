import { Link } from 'react-router'
import { ROUTES } from '../../constants/routes'

type LogoProps = {
  className?: string
}

function Logo({ className = 'text-3xl' }: LogoProps) {
  return (
    <Link to={ROUTES.home} className={`font-display text-black transition-colors hover:text-primary-deep ${className}`}>
      RGBored
    </Link>
  )
}

export default Logo
