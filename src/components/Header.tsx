import { useState } from 'react'
import { usePlayground } from '../contexts/PlaygroundContext'
import { useLayout } from '../contexts/LayoutContext'
import TailwindCheatSheet from './TailwindCheatSheet'

export default function Header() {
  const { name, isDirty, dispatch: pgDispatch } = usePlayground()
  const { state: layout, dispatch: layoutDispatch } = useLayout()
  const [editing, setEditing] = useState(false)
  const [editName, setEditName] = useState(name)
  const [cheatSheetOpen, setCheatSheetOpen] = useState(false)

  const startEditing = () => {
    setEditName(name)
    setEditing(true)
  }

  const confirmEdit = () => {
    const trimmed = editName.trim()
    if (trimmed) pgDispatch({ type: 'SET_NAME', name: trimmed })
    setEditing(false)
  }

  return (
    <header className="flex items-center justify-between px-4 py-2 bg-zinc-900 border-b border-zinc-800 shrink-0">
      <div className="flex items-center gap-2">
        <div className="w-3 h-3 rounded-full bg-red-500" />
        <div className="w-3 h-3 rounded-full bg-yellow-500" />
        <div className="w-3 h-3 rounded-full bg-green-500" />
        <span className="ml-3 text-sm font-semibold text-zinc-300 tracking-wide">
          Tom UI Playground
        </span>
        <span className="text-zinc-600 mx-1">/</span>
        {editing ? (
          <input
            autoFocus
            value={editName}
            onChange={e => setEditName(e.target.value)}
            onBlur={confirmEdit}
            onKeyDown={e => { if (e.key === 'Enter') confirmEdit(); if (e.key === 'Escape') setEditing(false) }}
            className="bg-zinc-800 text-sm text-zinc-200 px-2 py-0.5 rounded border border-zinc-700 outline-none focus:border-blue-500 w-40"
          />
        ) : (
          <button onClick={startEditing} className="text-sm text-zinc-400 hover:text-zinc-200 flex items-center gap-1">
            {name}
            {isDirty && <span className="w-2 h-2 rounded-full bg-yellow-500" title="Unsaved changes" />}
          </button>
        )}
      </div>
      <div className="flex items-center gap-3">
        <button
          onClick={() => layoutDispatch({ type: 'TOGGLE_ORIENTATION' })}
          className="text-zinc-500 hover:text-zinc-300 text-xs px-2 py-1 rounded hover:bg-zinc-800 transition-colors"
          title={`Switch to ${layout.orientation === 'horizontal' ? 'vertical' : 'horizontal'} layout`}
        >
          {layout.orientation === 'horizontal' ? '⬌' : '⬍'}
        </button>
        <button
          onClick={() => setCheatSheetOpen(true)}
          className="text-xs px-2.5 py-1 rounded font-semibold bg-cyan-500/10 text-cyan-400 hover:bg-cyan-500/20 transition-colors animate-[glow_3s_ease-in-out_infinite]"
        >
          Tailwind
        </button>
      </div>
      <TailwindCheatSheet open={cheatSheetOpen} onClose={() => setCheatSheetOpen(false)} />
    </header>
  )
}
