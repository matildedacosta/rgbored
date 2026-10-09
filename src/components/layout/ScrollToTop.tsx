import { useLayoutEffect } from 'react'
import { useLocation } from 'react-router'

// Start each new page at the top instead of keeping the previous scroll position
function ScrollToTop() {
  const { pathname } = useLocation()

  useLayoutEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])

  return null
}

export default ScrollToTop
