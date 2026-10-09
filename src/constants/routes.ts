export const ROUTES = {
  home: '/',
  theStory: '/the-story',
  projectHub: '/project-hub',
  category: (slug: string) => `/project-hub/${slug}`,
}
