import { ROUTES } from './routes'

export type NavLink = {
  label: string
  to: string
}

export const NAV_LINKS: NavLink[] = [
  { label: 'Project hub', to: ROUTES.projectHub },
  { label: 'The Story', to: ROUTES.theStory },
]
