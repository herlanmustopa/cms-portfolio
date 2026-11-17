import { CalendarDays, Folder, House, Image, Layers, MessageCircle, Share2, UserRound } from 'lucide-react'

export const navItems = [
  { to: '/', icon: House, label: 'Dashboard' },
  { to: '/projects', icon: Folder, label: 'Projects' },
  { to: '/timeline', icon: CalendarDays, label: 'Timeline' },
  { to: '/skills', icon: Layers, label: 'Skills' },
  { to: '/testimonials', icon: MessageCircle, label: 'Testimonials' },
  { to: '/about', icon: UserRound, label: 'About' },
  { to: '/contact', icon: Share2, label: 'Contact & Social' },
  { to: '/media', icon: Image, label: 'Media Library' },
]
