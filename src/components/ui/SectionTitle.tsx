import type { ReactNode } from 'react'

type SectionTitleProps = {
  children: ReactNode
  as?: 'h1' | 'h2'
  className?: string
}

function SectionTitle({ children, as: Heading = 'h2', className = '' }: SectionTitleProps) {
  return <Heading className={`mb-6 text-5xl md:mb-8 md:text-6xl ${className}`}>{children}</Heading>
}

export default SectionTitle
