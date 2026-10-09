import CategoryCard from '../components/ui/CategoryCard'
import Section from '../components/ui/Section'
import SectionTitle from '../components/ui/SectionTitle'
import { CATEGORIES } from '../data/categories'
import { usePageTitle } from '../hooks/usePageTitle'

// Layout to be expanded once the designer's elements are ready
function ProjectHubPage() {
  usePageTitle('Project hub')

  return (
    <Section>
      <SectionTitle as="h1">Project hub</SectionTitle>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {CATEGORIES.map((category) => (
          <CategoryCard key={category.slug} category={category} />
        ))}
      </div>
    </Section>
  )
}

export default ProjectHubPage
