import { cn } from '@/lib/utils'
import type { HTMLAttributes } from 'react'

export function Card({ className, children, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn('rounded-xl border border-zinc-800 bg-zinc-900/60 p-5', className)}
      {...props}
    >
      {children}
    </div>
  )
}
