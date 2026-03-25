import { useState, useRef, useEffect, useCallback } from 'react'
import { useLayout } from '../contexts/LayoutContext'
import type { ConsoleEntry } from '../types'

const LEVEL_STYLES: Record<string, { color: string; icon: string }> = {
  log: { color: 'text-zinc-400', icon: '▸' },
  info: { color: 'text-blue-400', icon: 'ℹ' },
  warn: { color: 'text-yellow-400', icon: '⚠' },
  error: { color: 'text-red-400', icon: '✕' },
}

interface ConsolePanelProps {
  entries: ConsoleEntry[]
  onClear: () => void
}

export default function ConsolePanel({ entries, onClear }: ConsolePanelProps) {
  const { state, dispatch } = useLayout()
  const [filter, setFilter] = useState<string | null>(null)
  const scrollRef = useRef<HTMLDivElement>(null)

  const consoleHeightRef = useRef(state.consoleHeight)
  consoleHeightRef.current = state.consoleHeight

  const errorCount = entries.filter(e => e.level === 'error').length
  const filtered = filter ? entries.filter(e => e.level === filter) : entries

  useEffect(() => {
    if (scrollRef.current && state.consoleOpen) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [entries, state.consoleOpen])

  const handleDragResize = useCallback((e: React.MouseEvent) => {
    e.preventDefault()
    const startY = e.clientY
    const startHeight = consoleHeightRef.current

    const onMouseMove = (ev: MouseEvent) => {
      const delta = startY - ev.clientY
      dispatch({ type: 'SET_CONSOLE_HEIGHT', height: startHeight + delta })
    }
    const onMouseUp = () => {
      document.removeEventListener('mousemove', onMouseMove)
      document.removeEventListener('mouseup', onMouseUp)
      document.body.style.cursor = ''
      document.body.style.userSelect = ''
    }
    document.addEventListener('mousemove', onMouseMove)
    document.addEventListener('mouseup', onMouseUp)
    document.body.style.cursor = 'row-resize'
    document.body.style.userSelect = 'none'
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dispatch])

  const bar = (
    <div
      className="flex items-center justify-between px-3 py-1.5 bg-zinc-900/80 border-t border-zinc-800 cursor-pointer select-none shrink-0"
      onClick={() => dispatch({ type: 'TOGGLE_CONSOLE' })}
    >
      <div className="flex items-center gap-2 text-xs text-zinc-400">
        <span>{state.consoleOpen ? '▾' : '▸'}</span>
        <span>Console</span>
        {errorCount > 0 && (
          <span className="bg-red-500/20 text-red-400 px-1.5 rounded-full text-[10px]">
            {errorCount}
          </span>
        )}
      </div>
      {state.consoleOpen && (
        <div className="flex items-center gap-1" onClick={e => e.stopPropagation()}>
          {['log', 'info', 'warn', 'error'].map(level => (
            <button
              key={level}
              onClick={() => setFilter(filter === level ? null : level)}
              className={`px-1.5 py-0.5 text-[10px] rounded ${
                filter === level ? 'bg-zinc-700 text-zinc-200' : 'text-zinc-500 hover:text-zinc-300'
              }`}
            >
              {level}
            </button>
          ))}
          <button
            onClick={onClear}
            className="ml-2 text-[10px] text-zinc-500 hover:text-zinc-300"
          >
            Clear
          </button>
        </div>
      )}
    </div>
  )

  if (!state.consoleOpen) return bar

  return (
    <div className="flex flex-col shrink-0" style={{ height: state.consoleHeight }}>
      <div
        onMouseDown={handleDragResize}
        className="h-1 cursor-row-resize bg-zinc-800 transition-colors shrink-0 relative group"
      >
        <div className="absolute -top-1.5 -bottom-1.5 left-0 right-0 cursor-row-resize z-10" />
        <div className="absolute inset-0 group-hover:bg-blue-500/60 transition-colors" />
      </div>
      {bar}
      <div ref={scrollRef} className="flex-1 overflow-auto bg-zinc-950 font-mono text-[11px] p-2">
        {filtered.length === 0 && (
          <div className="text-zinc-600 text-center py-4">No console output</div>
        )}
        {filtered.map(entry => {
          const style = LEVEL_STYLES[entry.level] ?? LEVEL_STYLES.log
          return (
            <div key={entry.id} className={`flex gap-2 py-0.5 ${style.color}`}>
              <span className="shrink-0 w-3">{style.icon}</span>
              <span className="text-zinc-600 shrink-0">
                {new Date(entry.timestamp).toLocaleTimeString()}
              </span>
              <span className="whitespace-pre-wrap break-all">{entry.args.join(' ')}</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
