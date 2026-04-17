import { cn } from '@/lib/utils'
import { useAuthStore } from '@/stores/auth.store'
import {
  Briefcase,
  Clock,
  Image,
  Info,
  LayoutDashboard,
  LogOut,
  Mail,
  MessageSquare,
  Wrench,
} from 'lucide-react'
import { NavLink } from 'react-router-dom'

const navItems = [
  { to: '/', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/projects', icon: Briefcase, label: 'Projects' },
  { to: '/timeline', icon: Clock, label: 'Timeline' },
  { to: '/skills', icon: Wrench, label: 'Skills' },
  { to: '/testimonials', icon: MessageSquare, label: 'Testimonials' },
  { to: '/about', icon: Info, label: 'About' },
  { to: '/contact', icon: Mail, label: 'Contact & Social' },
  { to: '/media', icon: Image, label: 'Media Library' },
]

export function Sidebar() {
  const logout = useAuthStore((s) => s.logout)

  return (
    <aside className="fixed left-0 top-0 h-full w-[220px] border-r border-zinc-800 bg-zinc-950 flex flex-col z-40">
      <div className="px-5 py-5 border-b border-zinc-800">
        <p className="text-sm font-bold text-zinc-100">Portfolio CMS</p>
        <p className="text-xs text-zinc-500 mt-0.5">herlanmustopa.com</p>
      </div>

      <nav className="flex-1 p-3 space-y-0.5 overflow-y-auto">
        {navItems.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors',
                isActive
                  ? 'bg-violet-600/20 text-violet-300'
                  : 'text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800',
              )
            }
          >
            <Icon size={16} />
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="p-3 border-t border-zinc-800">
        <button
          onClick={logout}
          className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-zinc-400 hover:text-red-400 hover:bg-red-500/10 transition-colors w-full"
        >
          <LogOut size={16} />
          Logout
        </button>
      </div>
    </aside>
  )
}
