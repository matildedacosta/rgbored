export type ProjectCategory = {
  slug: string
  name: string
  description: string
  image?: string
}

// Placeholder descriptions until real copy is ready
export const CATEGORIES: ProjectCategory[] = [
  {
    slug: 'illustration',
    name: 'Illustration',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore.',
  },
  {
    slug: 'album-single-covers',
    name: 'Album/Single Covers',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore.',
  },
  {
    slug: 'fashion',
    name: 'Fashion',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore.',
  },
  {
    slug: 'graphic-design',
    name: 'Graphic Design',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore.',
  },
]

export const getCategory = (slug: string | undefined) => CATEGORIES.find((category) => category.slug === slug)
