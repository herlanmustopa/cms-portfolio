import { cn } from '@/lib/utils'
import { useState } from 'react'

interface Tab { id: string; label: string }
interface TabsProps {
  tabs: Tab[]
  children: (activeTab: string) => React.ReactNode
  defaultTab?: string
}

export function Tabs({ tabs, children, defaultTab }: TabsProps) {
  const [active, setActive] = useState(defaultTab ?? tabs[0]?.id)
  return (
    <div>
      <div className="flex gap-1 border-b border-zinc-800 mb-5">
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => setActive(t.id)}
            className={cn(
              'px-4 py-2 text-sm font-medium transition-colors -mb-px border-b-2',
              active === t.id
                ? 'text-violet-400 border-violet-500'
                : 'text-zinc-500 border-transparent hover:text-zinc-300',
            )}
          >
            {t.label}
          </button>
        ))}
      </div>
      {children(active)}
    </div>
  )
}
