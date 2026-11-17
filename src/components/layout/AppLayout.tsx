import { ChevronRight, ExternalLink, Menu } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { Sidebar } from './Sidebar'
import { navItems } from './navigation'
export function AppLayout() {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()
  const currentPage = navItems.find(item => item.to === location.pathname)?.label ?? 'Dashboard'
  useEffect(() => {
    if (!menuOpen) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const close = (event: KeyboardEvent) => { if (event.key === 'Escape') setMenuOpen(false) }
    window.addEventListener('keydown', close)
    return () => { document.body.style.overflow = previous; window.removeEventListener('keydown', close) }
  }, [menuOpen])
  return (
    <div className="app-shell">
      <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] bg-white p-3 rounded-lg text-sm">Skip to content</a>
      <Sidebar open={menuOpen} onClose={() => setMenuOpen(false)} />
      <div className="app-workspace">
        <header className="topbar">
          <div className="flex items-center gap-3">
            <button className="mobile-menu" onClick={() => setMenuOpen(true)} aria-label="Open navigation" aria-expanded={menuOpen} aria-controls="workspace-navigation"><Menu size={20} /></button>
            <div className="breadcrumb"><span>Workspace</span><ChevronRight size={12} className="text-faint" /><span>{currentPage}</span></div>
          </div>
          <a className="topbar-link" href="https://herlanmustopa.com" target="_blank" rel="noreferrer"><ExternalLink size={13} /><span>Visit portfolio</span></a>
        </header>
        <main id="main-content" className="workspace-main"><Outlet /></main>
        <footer className="workspace-footer"><strong>Portfolio CMS</strong><span>Made for your next chapter.</span></footer>
      </div>
    </div>
  )
}
