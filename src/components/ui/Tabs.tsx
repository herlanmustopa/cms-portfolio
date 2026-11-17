import { useId, useRef, useState } from 'react'
interface Tab { id: string; label: string }
export function Tabs({ tabs, children, defaultTab }: {
  tabs: Tab[]; children: (activeTab: string) => React.ReactNode; defaultTab?: string
}) {
  const [active, setActive] = useState(defaultTab ?? tabs[0]?.id)
  const groupId = useId()
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
  return (
    <div>
      <div className="ui-tabs" role="tablist" aria-label="Content language and settings">
        {tabs.map((tab, i) => (
          <button key={tab.id} ref={(el) => { tabRefs.current[i] = el }} type="button"
            role="tab" id={`${groupId}-${tab.id}`} aria-controls={`${groupId}-panel`}
            aria-selected={active === tab.id} tabIndex={active === tab.id ? 0 : -1}
            onClick={() => setActive(tab.id)} className="ui-tab"
            onKeyDown={(event) => {
              let next = i
              if (event.key === 'ArrowRight') next = (i + 1) % tabs.length
              else if (event.key === 'ArrowLeft') next = (i - 1 + tabs.length) % tabs.length
              else if (event.key === 'Home') next = 0
              else if (event.key === 'End') next = tabs.length - 1
              else return
              event.preventDefault()
              setActive(tabs[next].id)
              tabRefs.current[next]?.focus()
            }}>
            {tab.label}
          </button>
        ))}
      </div>
      <div id={`${groupId}-panel`} role="tabpanel" aria-labelledby={`${groupId}-${active}`}>{children(active)}</div>
    </div>
  )
}
