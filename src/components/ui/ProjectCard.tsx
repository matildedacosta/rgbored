import { getCategory } from '../../data/categories'
import type { Project } from '../../data/projects'
import ImagePlaceholder from './ImagePlaceholder'

type ProjectCardProps = {
  project: Project
  showCategory?: boolean
}

function ProjectCard({ project, showCategory = true }: ProjectCardProps) {
  const category = getCategory(project.categorySlug)

  return (
    <article className="flex flex-col rounded-2xl border border-primary-dark p-3">
      <ImagePlaceholder src={project.image} alt={project.title} className="aspect-square w-full rounded-xl" />
      <h3 className="mt-3 text-2xl">{project.title}</h3>
      <p className="mt-1 text-sm italic">
        {project.discipline} {project.year}
      </p>
      {showCategory && category && (
        <span className="mt-3 self-start rounded-lg bg-primary-light px-2.5 py-1 text-xs italic">{category.name}</span>
      )}
    </article>
  )
}

export default ProjectCard
