import { useLayout } from '../contexts/LayoutContext'
import type { DrawerType } from '../types'

const ITEMS: { id: DrawerType; icon: string; label: string }[] = [
  { id: 'files', icon: '📁', label: 'Files' },
  { id: 'snippets', icon: '⚡', label: 'Snippets' },
  { id: 'saves', icon: '💾', label: 'Saves' },
  { id: 'settings', icon: '⚙', label: 'Settings' },
]

export default function ActivityBar() {
  const { state, dispatch } = useLayout()

  return (
    <div className="w-10 bg-zinc-900 border-r border-zinc-800 flex flex-col items-center py-2 gap-1 shrink-0">
      {ITEMS.map(item => (
        <button
          key={item.id}
          onClick={() => dispatch({ type: 'TOGGLE_DRAWER', drawer: item.id! })}
          className={`w-8 h-8 flex items-center justify-center rounded text-sm transition-colors ${
            state.activeDrawer === item.id
              ? 'bg-zinc-700 text-white'
              : 'text-zinc-500 hover:text-zinc-300 hover:bg-zinc-800'
          }`}
          title={item.label}
        >
          {item.icon}
        </button>
      ))}
    </div>
  )
}
