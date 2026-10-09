import OutAndAbout from '../components/sections/OutAndAbout'
import TheStory from '../components/sections/TheStory'
import { usePageTitle } from '../hooks/usePageTitle'

function TheStoryPage() {
  usePageTitle('The Story')

  return (
    <>
      <TheStory isFull titleAs="h1" />
      <OutAndAbout />
    </>
  )
}

export default TheStoryPage
