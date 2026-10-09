import { useRef, useState } from 'react'
import { OUT_AND_ABOUT } from '../../data/outAndAbout'
import ImagePlaceholder from '../ui/ImagePlaceholder'
import Section from '../ui/Section'
import SectionTitle from '../ui/SectionTitle'

type ArrowButtonProps = {
  direction: 'previous' | 'next'
  disabled: boolean
  onClick: () => void
}

function ArrowButton({ direction, disabled, onClick }: ArrowButtonProps) {
  return (
    <button
      type="button"
      aria-label={direction === 'previous' ? 'Previous pictures' : 'Next pictures'}
      disabled={disabled}
      onClick={onClick}
      className="flex h-10 w-10 items-center justify-center rounded-xl border border-black/10 transition-colors hover:bg-primary-light disabled:opacity-30 disabled:hover:bg-transparent"
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className={`h-5 w-5 ${direction === 'previous' ? 'rotate-180' : ''}`}
      >
        <path d="m9 6 6 6-6 6" />
      </svg>
    </button>
  )
}

function OutAndAbout() {
  const trackRef = useRef<HTMLUListElement>(null)
  const [canScrollPrevious, setCanScrollPrevious] = useState(false)
  const [canScrollNext, setCanScrollNext] = useState(true)

  const updateScrollState = () => {
    const track = trackRef.current
    if (!track) return

    setCanScrollPrevious(track.scrollLeft > 0)
    setCanScrollNext(track.scrollLeft + track.clientWidth < track.scrollWidth - 1)
  }

  const scroll = (direction: 1 | -1) => {
    const track = trackRef.current
    if (!track) return

    track.scrollBy({ left: direction * track.clientWidth * 0.8, behavior: 'smooth' })
  }

  return (
    <Section id="out-and-about">
      <div className="flex items-end justify-between gap-4">
        <SectionTitle>Out &amp; About</SectionTitle>

        <div className="mb-6 flex gap-2 md:mb-8">
          <ArrowButton direction="previous" disabled={!canScrollPrevious} onClick={() => scroll(-1)} />
          <ArrowButton direction="next" disabled={!canScrollNext} onClick={() => scroll(1)} />
        </div>
      </div>

      <ul
        ref={trackRef}
        onScroll={updateScrollState}
        className="flex snap-x snap-mandatory gap-6 overflow-x-auto pb-2 [scrollbar-width:none]"
      >
        {OUT_AND_ABOUT.map((item) => (
          <li key={item.id} className="w-64 shrink-0 snap-start md:w-72">
            <ImagePlaceholder src={item.image} alt={item.title} className="aspect-[4/5] w-full rounded-xl" />
            <h3 className="mt-3 text-xl">{item.title}</h3>
            <p className="text-sm text-black/70 italic">
              {item.place}, {item.date}
            </p>
          </li>
        ))}
      </ul>
    </Section>
  )
}

export default OutAndAbout
