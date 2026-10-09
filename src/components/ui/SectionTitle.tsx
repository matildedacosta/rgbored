import type { ReactNode } from 'react'

type SectionTitleProps = {
  children: ReactNode
  className?: string
}

function SectionTitle({ children, className = '' }: SectionTitleProps) {
  return <h2 className={`mb-6 text-5xl md:mb-8 md:text-6xl ${className}`}>{children}</h2>
}

export default SectionTitle
