import { BrowserRouter, Route, Routes } from 'react-router'
import Layout from './components/layout/Layout'
import CategoryPage from './pages/CategoryPage'
import Home from './pages/Home'
import NotFoundPage from './pages/NotFoundPage'
import ProjectHubPage from './pages/ProjectHubPage'
import TheStoryPage from './pages/TheStoryPage'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="the-story" element={<TheStoryPage />} />
          <Route path="project-hub" element={<ProjectHubPage />} />
          <Route path="project-hub/:slug" element={<CategoryPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
