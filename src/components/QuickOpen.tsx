import { useState, useEffect, useRef } from 'react'
import { useFileSystem } from '../contexts/FileSystemContext'

interface QuickOpenProps {
  open: boolean
  onClose: () => void
}

export default function QuickOpen({ open, onClose }: QuickOpenProps) {
  const { files, dispatch } = useFileSystem()
  const [query, setQuery] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)

  const allFiles = Object.keys(files)
  const filtered = query
    ? allFiles.filter(f => f.toLowerCase().includes(query.toLowerCase()))
    : allFiles

  useEffect(() => {
    if (open) {
      setQuery('')
      setTimeout(() => inputRef.current?.focus(), 0)
    }
  }, [open])

  const select = (name: string) => {
    dispatch({ type: 'SET_ACTIVE', name })
    onClose()
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') onClose()
    if (e.key === 'Enter' && filtered.length > 0) select(filtered[0])
  }

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-[20vh]" onClick={onClose}>
      <div
        className="w-80 bg-zinc-900 border border-zinc-700 rounded-lg shadow-2xl overflow-hidden"
        onClick={e => e.stopPropagation()}
      >
        <input
          ref={inputRef}
          value={query}
          onChange={e => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Open file..."
          className="w-full bg-transparent text-sm text-zinc-200 px-3 py-2 outline-none border-b border-zinc-800"
        />
        <div className="max-h-48 overflow-y-auto">
          {filtered.map(name => (
            <button
              key={name}
              onClick={() => select(name)}
              className="w-full text-left px-3 py-1.5 text-xs text-zinc-300 hover:bg-zinc-800 flex items-center gap-2"
            >
              <span className={name.endsWith('.css') ? 'text-blue-400' : 'text-yellow-400'}>
                {name.endsWith('.css') ? '#' : '⟨⟩'}
              </span>
              {name}
            </button>
          ))}
          {filtered.length === 0 && (
            <div className="px-3 py-2 text-xs text-zinc-600">No files found</div>
          )}
        </div>
      </div>
    </div>
  )
}
