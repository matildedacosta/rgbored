export type OutAndAboutItem = {
  id: string
  title: string
  place: string
  date: string
  image?: string
}

// Placeholder entries until real content is ready
export const OUT_AND_ABOUT: OutAndAboutItem[] = Array.from({ length: 6 }, (_, index) => ({
  id: `out-and-about-${index + 1}`,
  title: 'Event title',
  place: 'Place',
  date: 'Date',
}))
