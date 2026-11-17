import { cn } from '@/lib/utils'
export function Badge({ children, variant = 'default', className }: {
  children: React.ReactNode; variant?: 'default' | 'success' | 'warning' | 'danger'; className?: string
}) {
  return <span className={cn('ui-badge', `ui-badge-${variant}`, className)}>{children}</span>
}
