import type { ReactNode } from 'react'

type SectionProps = {
  id?: string
  className?: string
  children: ReactNode
}

// Shared section spacing: 30px/32px on mobile, 60px/48px on tablet, 120px/64px on desktop
function Section({ id, className = '', children }: SectionProps) {
  return (
    <section id={id} className={`scroll-mt-20 px-7.5 py-8 md:px-15 md:py-12 lg:px-30 lg:py-16 ${className}`}>
      {children}
    </section>
  )
}

export default Section
