import { CONTACT_EMAIL } from '../../constants/contact'
import { LOREM_IPSUM } from '../../data/placeholder'
import Button from '../ui/Button'
import Section from '../ui/Section'
import SectionTitle from '../ui/SectionTitle'

function Contact() {
  return (
    <Section id="contact" className="flex flex-col items-center text-center">
      <SectionTitle>Let&rsquo;s talk</SectionTitle>

      <p className="max-w-3xl leading-relaxed">{LOREM_IPSUM}</p>

      <a
        href={`mailto:${CONTACT_EMAIL}`}
        className="mt-6 text-primary-deep underline underline-offset-4 transition-colors hover:text-black"
      >
        {CONTACT_EMAIL}
      </a>

      <Button href={`mailto:${CONTACT_EMAIL}`} className="mt-8">
        Send me an email
      </Button>
    </Section>
  )
}

export default Contact
