import Contact from '../components/sections/Contact'
import Hero from '../components/sections/Hero'
import OutAndAbout from '../components/sections/OutAndAbout'
import ProjectHub from '../components/sections/ProjectHub'
import TheStory from '../components/sections/TheStory'
import { usePageTitle } from '../hooks/usePageTitle'

function Home() {
  usePageTitle()

  return (
    <>
      <Hero />
      <ProjectHub />
      <TheStory />
      <OutAndAbout />
      <Contact />
    </>
  )
}

export default Home
