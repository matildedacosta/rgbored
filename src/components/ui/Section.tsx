import type { ReactNode } from 'react'
import { PAGE_GUTTER } from '../../constants/layout'

type SectionProps = {
  id?: string
  className?: string
  children: ReactNode
}

// Shared section spacing: page gutter on the sides, 32px/48px/64px top and bottom
function Section({ id, className = '', children }: SectionProps) {
  return (
    <section id={id} className={`scroll-mt-20 py-8 md:py-12 lg:py-16 ${PAGE_GUTTER} ${className}`}>
      {children}
    </section>
  )
}

export default Section
