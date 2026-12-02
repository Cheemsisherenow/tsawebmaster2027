import { Route, Routes } from 'react-router-dom'
import Footer from './components/Footer'
import Navbar from './components/Navbar'
import ScrollToTop from './components/ScrollToTop'
import Toast from './components/Toast'
import { PlayerProvider, usePlayer } from './context/PlayerContext'
import CourseRoute from './pages/CoursePage'
import Dashboard from './pages/Dashboard'
import Home from './pages/Home'
import Layers from './pages/Layers'
import NotFound from './pages/NotFound'

function AppToasts() {
  const { levelUpToast, dismissLevelUpToast, relicToast, dismissRelicToast } = usePlayer()

  return (
    <div className="toast-stack">
      {levelUpToast && (
        <Toast
          tone="levelup"
          title="LEVEL UP!"
          message={`You reached level ${levelUpToast}.`}
          onDismiss={dismissLevelUpToast}
        />
      )}
      {relicToast && (
        <Toast tone="relic" title="Relic found!" message={relicToast.name} onDismiss={dismissRelicToast} />
      )}
    </div>
  )
}

function App() {
  return (
    <PlayerProvider>
      <ScrollToTop />
      <a href="#main-content" className="skip-link btn btn--primary btn--small">
        Skip to content
      </a>
      <Navbar />
      <AppToasts />
      <main id="main-content" className="site-main" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/layers" element={<Layers />} />
          <Route path="/layers/:slug" element={<CourseRoute />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </PlayerProvider>
  )
}

export default App
