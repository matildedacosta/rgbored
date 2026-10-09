export type Project = {
  id: string
  title: string
  discipline: string
  year: number
  category: string
  image?: string
}

// Placeholder projects until real content is ready
export const PROJECTS: Project[] = Array.from({ length: 8 }, (_, index) => ({
  id: `project-${index + 1}`,
  title: 'Notas Musicais',
  discipline: 'Illustration',
  year: 2022,
  category: 'Album/Single Cover',
}))
