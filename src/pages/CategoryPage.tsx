import { useParams } from 'react-router'
import Breadcrumb from '../components/ui/Breadcrumb'
import Button from '../components/ui/Button'
import ProjectCard from '../components/ui/ProjectCard'
import Section from '../components/ui/Section'
import SectionTitle from '../components/ui/SectionTitle'
import { ROUTES } from '../constants/routes'
import { CATEGORIES, getCategory } from '../data/categories'
import { getProjectsByCategory } from '../data/projects'
import { usePageTitle } from '../hooks/usePageTitle'
import NotFoundPage from './NotFoundPage'

function CategoryPage() {
  const { slug } = useParams()
  const category = getCategory(slug)

  usePageTitle(category?.name ?? 'Page not found')

  if (!category) {
    return <NotFoundPage />
  }

  const projects = getProjectsByCategory(category.slug)
  const otherCategories = CATEGORIES.filter((other) => other.slug !== category.slug)

  return (
    <>
      <Section>
        <Breadcrumb items={[{ label: 'Project hub', to: ROUTES.projectHub }, { label: category.name }]} />
        <SectionTitle as="h1" className="!mb-3">
          {category.name}
        </SectionTitle>
        <p className="mb-8 max-w-prose leading-relaxed md:mb-10">{category.description}</p>

        {/* Pagination to be added once the real projects are in */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} showCategory={false} />
          ))}
        </div>
      </Section>

      <Section className="border-t border-black/5">
        <nav aria-label="Other project types" className="flex flex-wrap justify-center gap-3">
          {otherCategories.map((other) => (
            <Button key={other.slug} to={ROUTES.category(other.slug)} variant="outline">
              {other.name}
            </Button>
          ))}
        </nav>
      </Section>
    </>
  )
}

export default CategoryPage
