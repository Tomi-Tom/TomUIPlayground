import { useEffect } from 'react'

interface ShortcutHandlers {
  onSave: () => void
  onQuickOpen: () => void
  onToggleDrawer: () => void
  onToggleConsole: () => void
  onToggleOrientation: () => void
}

export function useKeyboardShortcuts(handlers: ShortcutHandlers) {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      const mod = e.metaKey || e.ctrlKey

      if (mod && e.key === 's') {
        e.preventDefault()
        handlers.onSave()
      } else if (mod && e.key === 'p') {
        e.preventDefault()
        handlers.onQuickOpen()
      } else if (mod && e.shiftKey && e.key.toLowerCase() === 'b') {
        e.preventDefault()
        handlers.onToggleDrawer()
      } else if (mod && e.key === 'j') {
        e.preventDefault()
        handlers.onToggleConsole()
      } else if (mod && e.key === '\\') {
        e.preventDefault()
        handlers.onToggleOrientation()
      }
    }

    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [handlers])
}
