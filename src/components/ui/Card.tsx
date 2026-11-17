import { cn } from '@/lib/utils'
import type { HTMLAttributes } from 'react'
export function Card({ className, children, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('ui-card', className)} {...props}>{children}</div>
}
