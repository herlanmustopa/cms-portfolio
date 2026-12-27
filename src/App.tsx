import { Navigate, Route, BrowserRouter as Router, Routes } from 'react-router-dom'
import { AppLayout } from './components/layout/AppLayout'
import { ProtectedRoute } from './components/layout/ProtectedRoute'
import AboutPage from './pages/about/AboutPage'
import ContactPage from './pages/contact/ContactPage'
import DashboardPage from './pages/dashboard/DashboardPage'
import LoginPage from './pages/login/LoginPage'
import MediaPage from './pages/media/MediaPage'
import ProjectsPage from './pages/projects/ProjectsPage'
import SkillsPage from './pages/skills/SkillsPage'
import TestimonialsPage from './pages/testimonials/TestimonialsPage'
import TimelinePage from './pages/timeline/TimelinePage'

export default function App() {
  return (
    <Router basename={import.meta.env.BASE_URL}>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route element={<ProtectedRoute />}>
          <Route element={<AppLayout />}>
            <Route index element={<DashboardPage />} />
            <Route path="projects" element={<ProjectsPage />} />
            <Route path="timeline" element={<TimelinePage />} />
            <Route path="skills" element={<SkillsPage />} />
            <Route path="testimonials" element={<TestimonialsPage />} />
            <Route path="about" element={<AboutPage />} />
            <Route path="contact" element={<ContactPage />} />
            <Route path="media" element={<MediaPage />} />
          </Route>
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  )
}
