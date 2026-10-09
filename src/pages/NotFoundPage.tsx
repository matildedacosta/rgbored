import Button from '../components/ui/Button'
import Section from '../components/ui/Section'
import SectionTitle from '../components/ui/SectionTitle'
import { ROUTES } from '../constants/routes'
import { usePageTitle } from '../hooks/usePageTitle'

function NotFoundPage() {
  usePageTitle('Page not found')

  return (
    <Section className="flex flex-col items-center text-center">
      <SectionTitle as="h1">Page not found</SectionTitle>
      <p className="mb-8">The page you&rsquo;re looking for doesn&rsquo;t exist.</p>
      <Button to={ROUTES.home}>Back to home</Button>
    </Section>
  )
}

export default NotFoundPage
