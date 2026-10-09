type LogoProps = {
  className?: string
}

function Logo({ className = 'text-3xl' }: LogoProps) {
  return (
    <a href="#top" className={`font-display text-black transition-colors hover:text-primary-deep ${className}`}>
      RGBored
    </a>
  )
}

export default Logo
