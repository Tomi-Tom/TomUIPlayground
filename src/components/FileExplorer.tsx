import { useState } from 'react'
import { useFileSystem } from '../contexts/FileSystemContext'

export default function FileExplorer() {
  const { files, activeFile, dispatch, validateFilename } = useFileSystem()
  const [newName, setNewName] = useState('')
  const [creating, setCreating] = useState(false)
  const [renaming, setRenaming] = useState<string | null>(null)
  const [renameValue, setRenameValue] = useState('')
  const [error, setError] = useState<string | null>(null)

  const fileNames = Object.keys(files).sort((a, b) => {
    if (a === 'App.tsx') return -1
    if (b === 'App.tsx') return 1
    return a.localeCompare(b)
  })

  const handleCreate = () => {
    const err = validateFilename(newName)
    if (err) { setError(err); return }
    dispatch({ type: 'CREATE_FILE', name: newName })
    setNewName('')
    setCreating(false)
    setError(null)
  }

  const handleRename = (oldName: string) => {
    const err = validateFilename(renameValue)
    if (err) { setError(err); return }
    dispatch({ type: 'RENAME_FILE', oldName, newName: renameValue })
    setRenaming(null)
    setError(null)
  }

  return (
    <div className="p-3">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Files</h3>
        <button
          onClick={() => { setCreating(true); setError(null) }}
          className="text-zinc-500 hover:text-zinc-300 text-sm"
          title="New file"
        >
          +
        </button>
      </div>

      {error && <div className="text-[10px] text-red-400 mb-2 px-1">{error}</div>}

      {creating && (
        <div className="mb-2">
          <input
            autoFocus
            value={newName}
            onChange={e => setNewName(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter') handleCreate(); if (e.key === 'Escape') { setCreating(false); setError(null) } }}
            placeholder="filename.tsx"
            className="w-full bg-zinc-800 text-xs text-zinc-200 px-2 py-1 rounded border border-zinc-700 outline-none focus:border-blue-500"
          />
        </div>
      )}

      {fileNames.map(name => (
        <div key={name}>
          {renaming === name ? (
            <input
              autoFocus
              value={renameValue}
              onChange={e => setRenameValue(e.target.value)}
              onKeyDown={e => { if (e.key === 'Enter') handleRename(name); if (e.key === 'Escape') { setRenaming(null); setError(null) } }}
              onBlur={() => { setRenaming(null); setError(null) }}
              className="w-full bg-zinc-800 text-xs text-zinc-200 px-2 py-1 rounded border border-zinc-700 outline-none focus:border-blue-500 mb-0.5"
            />
          ) : (
            <div
              className={`flex items-center justify-between px-2 py-1 rounded text-xs cursor-pointer group ${
                activeFile === name ? 'bg-zinc-800 text-zinc-200' : 'text-zinc-400 hover:bg-zinc-800/50 hover:text-zinc-300'
              }`}
              onClick={() => dispatch({ type: 'SET_ACTIVE', name })}
            >
              <div className="flex items-center gap-1.5">
                <span className={name.endsWith('.css') ? 'text-blue-400' : 'text-yellow-400'}>
                  {name.endsWith('.css') ? '#' : '⟨⟩'}
                </span>
                <span>{name}</span>
              </div>
              {name !== 'App.tsx' && (
                <div className="hidden group-hover:flex items-center gap-1.5">
                  <button
                    onClick={e => { e.stopPropagation(); setRenaming(name); setRenameValue(name); setError(null) }}
                    className="text-zinc-500 hover:text-zinc-200 hover:bg-zinc-700 text-xs w-6 h-6 flex items-center justify-center rounded transition-colors"
                    title="Rename"
                  >
                    ✎
                  </button>
                  <button
                    onClick={e => { e.stopPropagation(); dispatch({ type: 'DELETE_FILE', name }) }}
                    className="text-zinc-500 hover:text-red-400 hover:bg-red-500/10 text-xs w-6 h-6 flex items-center justify-center rounded transition-colors"
                    title="Delete"
                  >
                    ✕
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      ))}
    </div>
  )
}
