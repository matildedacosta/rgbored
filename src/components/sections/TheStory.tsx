import { LOREM_IPSUM } from '../../data/placeholder'
import ImagePlaceholder from '../ui/ImagePlaceholder'
import Section from '../ui/Section'
import SectionTitle from '../ui/SectionTitle'

type TheStoryProps = {
  // The full version (The Story page) adds a second block with a picture on the right
  isFull?: boolean
  titleAs?: 'h1' | 'h2'
}

function TheStory({ isFull = false, titleAs = 'h2' }: TheStoryProps) {
  return (
    <Section id="the-story">
      <SectionTitle as={titleAs}>The Story</SectionTitle>

      <div className="grid items-start gap-8 md:grid-cols-[18rem_1fr] lg:grid-cols-[22rem_1fr] lg:gap-12">
        <ImagePlaceholder alt="The Story" className="aspect-[4/5] w-full max-w-72 rounded-xl md:max-w-none" />

        <div className="flex max-w-prose flex-col gap-4 leading-relaxed">
          <p>{LOREM_IPSUM}</p>
          <p>{LOREM_IPSUM}</p>
          <p>{LOREM_IPSUM}</p>
        </div>
      </div>

      {isFull && (
        <div className="mt-8 grid items-start gap-8 md:mt-12 md:grid-cols-[1fr_18rem] lg:grid-cols-[1fr_22rem] lg:gap-12">
          <ImagePlaceholder
            alt="The Story"
            className="aspect-[4/5] w-full max-w-72 rounded-xl md:order-last md:max-w-none"
          />

          <div className="flex max-w-prose flex-col gap-4 leading-relaxed">
            <p>{LOREM_IPSUM}</p>
            <p>{LOREM_IPSUM}</p>
            <p>{LOREM_IPSUM}</p>
          </div>
        </div>
      )}
    </Section>
  )
}

export default TheStory
