import { useEffect } from 'react'
import { Outlet, Route, Routes, useLocation } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import Portfolio from './pages/Portfolio'
import Project from './pages/Project'
import About from './pages/About'
import Contact from './pages/Contact'
import Brand from './pages/Brand'
import NotFound from './pages/NotFound'
import AdminPage from './admin/AdminPage'
import ContentProvider from './lib/ContentProvider'
import useSession from './lib/useSession'
import ComingSoon from './pages/ComingSoon'
import { launched } from './data/site'

// The preview build and local development always show the full site.
const isPreview = Boolean(import.meta.env.VITE_PREVIEW || import.meta.env.DEV)

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

function SiteLayout() {
  const session = useSession()
  const hidden = !launched && !isPreview

  // Wait for the session check so the full site never flashes for visitors.
  if (hidden && session === undefined) return null
  if (hidden && !session) return <ComingSoon />

  return (
    <>
      {hidden && (
        <p className="prelaunch-bar" role="status">
          Only you can see this. Visitors see a “coming soon” page until the site is launched.
        </p>
      )}
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  )
}

export default function App() {
  return (
    <ContentProvider>
      <ScrollToTop />
      <Routes>
        <Route path="/admin" element={<AdminPage />} />
        <Route element={<SiteLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/portfolio/:slug" element={<Project />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          {isPreview && <Route path="/brand" element={<Brand />} />}
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </ContentProvider>
  )
}
