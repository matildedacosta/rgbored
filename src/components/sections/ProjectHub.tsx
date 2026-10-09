import { ROUTES } from '../../constants/routes'
import { FEATURED_PROJECTS } from '../../data/projects'
import Button from '../ui/Button'
import ProjectCard from '../ui/ProjectCard'
import Section from '../ui/Section'
import SectionTitle from '../ui/SectionTitle'

function ProjectHub() {
  return (
    <Section id="project-hub">
      <SectionTitle>Project hub</SectionTitle>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {FEATURED_PROJECTS.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>

      <div className="mt-10 flex justify-center">
        <Button to={ROUTES.projectHub} variant="outline">
          Explore the hub
        </Button>
      </div>
    </Section>
  )
}

export default ProjectHub
