import { useEffect, useRef, type ReactNode } from 'react'
import { useLayout } from '../contexts/LayoutContext'

export default function Drawer({ children }: { children: ReactNode }) {
  const { state, dispatch } = useLayout()
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!state.activeDrawer) return
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') dispatch({ type: 'SET_DRAWER', drawer: null })
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [state.activeDrawer, dispatch])

  useEffect(() => {
    if (!state.activeDrawer) return
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        const activityBar = ref.current.previousElementSibling
        if (activityBar?.contains(e.target as Node)) return
        dispatch({ type: 'SET_DRAWER', drawer: null })
      }
    }
    const timer = setTimeout(() => document.addEventListener('mousedown', handler), 0)
    return () => { clearTimeout(timer); document.removeEventListener('mousedown', handler) }
  }, [state.activeDrawer, dispatch])

  if (!state.activeDrawer) return null

  return (
    <div
      ref={ref}
      className="absolute left-10 top-0 bottom-0 w-64 bg-zinc-900 border-r border-zinc-700 z-20 shadow-xl overflow-y-auto"
    >
      {children}
    </div>
  )
}
