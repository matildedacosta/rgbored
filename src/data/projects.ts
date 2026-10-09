import { CATEGORIES } from './categories'

export type Project = {
  id: string
  title: string
  discipline: string
  year: number
  categorySlug: string
  image?: string
}

const PROJECTS_PER_CATEGORY = 8

// Placeholder projects until real content is ready
export const PROJECTS: Project[] = CATEGORIES.flatMap((category) =>
  Array.from({ length: PROJECTS_PER_CATEGORY }, (_, index) => ({
    id: `${category.slug}-${index + 1}`,
    title: 'Notas Musicais',
    discipline: 'Illustration',
    year: 2022,
    categorySlug: category.slug,
  })),
)

export const getProjectsByCategory = (slug: string) => PROJECTS.filter((project) => project.categorySlug === slug)

// Two from each category for the home page preview
export const FEATURED_PROJECTS: Project[] = CATEGORIES.flatMap((category) =>
  getProjectsByCategory(category.slug).slice(0, 2),
)
