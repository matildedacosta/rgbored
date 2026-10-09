import type { ComponentType, SVGProps } from 'react'
import EmailIcon from '../components/icons/EmailIcon'
import InstagramIcon from '../components/icons/InstagramIcon'
import LinkedInIcon from '../components/icons/LinkedInIcon'

export type SocialLink = {
  label: string
  href: string
  icon: ComponentType<SVGProps<SVGSVGElement>>
}

// LinkedIn URL and email address to be confirmed
export const SOCIAL_LINKS: SocialLink[] = [
  { label: 'Instagram', href: 'https://www.instagram.com/rgbored', icon: InstagramIcon },
  { label: 'LinkedIn', href: '#', icon: LinkedInIcon },
  { label: 'Email', href: '#', icon: EmailIcon },
]
