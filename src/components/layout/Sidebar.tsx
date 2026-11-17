import { useAuthStore } from '@/stores/auth.store'
import { ArrowUpRight, Globe, LogOut, X } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { Brand } from './Brand'
import { navItems } from './navigation'

export function Sidebar({ open, onClose }: { open: boolean; onClose: () => void }) {
  const logout = useAuthStore(s => s.logout)
  const user = useAuthStore(s => s.user)
  return (
    <>
      {open && <button className="sidebar-shade" aria-label="Close navigation" onClick={onClose} />}
      <aside className={`sidebar${open ? ' open' : ''}`} id="workspace-navigation" aria-label="Workspace navigation">
        <div className="relative"><Brand /><button className="mobile-menu absolute right-3 top-3" onClick={onClose} aria-label="Close navigation"><X size={18} /></button></div>
        <nav className="flex-1 overflow-y-auto" aria-label="Main navigation">
          <div className="nav-group">
            <p className="nav-label">Workspace</p>
            {navItems.slice(0, 5).map(({ to, icon: Icon, label }) => <NavLink key={to} to={to} end={to === '/'} onClick={onClose}
              className={({ isActive }) => `nav-item${isActive ? ' active' : ''}`}><Icon size={18} strokeWidth={1.65} />{label}</NavLink>)}
          </div>
          <div className="nav-group mt-5">
            <p className="nav-label">Portfolio</p>
            {navItems.slice(5).map(({ to, icon: Icon, label }) => <NavLink key={to} to={to} onClick={onClose}
              className={({ isActive }) => `nav-item${isActive ? ' active' : ''}`}><Icon size={18} strokeWidth={1.65} />{label}</NavLink>)}
          </div>
        </nav>
        <div className="sidebar-bottom">
          <a className="sidebar-site" href="https://herlanmustopa.com" target="_blank" rel="noreferrer"><Globe size={16} /><span>View your portfolio</span><ArrowUpRight size={13} className="ml-auto" /></a>
          <div className="sidebar-account">
            <span className="avatar">HM</span>
            <div className="min-w-0"><p className="text-xs font-semibold truncate">Herlan Mustopa</p><p className="text-[10px] text-subtle mt-1 truncate">{user?.role ?? 'Portfolio admin'}</p></div>
            <button onClick={logout} className="logout-button" aria-label="Logout" title="Logout"><LogOut size={16} /></button>
          </div>
        </div>
      </aside>
    </>
  )
}
