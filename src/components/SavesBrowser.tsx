import { useState, useRef, useEffect } from 'react'
import { useFileSystem } from '../contexts/FileSystemContext'
import { usePlayground } from '../contexts/PlaygroundContext'
import { loadSaves, deleteSave, renameSave, exportPlayground, importPlayground } from '../utils/storage'

export default function SavesBrowser() {
  const { files, dispatch: fsDispatch } = useFileSystem()
  const { name, isDirty, saveId, dispatch: pgDispatch, save } = usePlayground()
  const [saves, setSaves] = useState(loadSaves)
  const [renamingId, setRenamingId] = useState<string | null>(null)
  const [renameValue, setRenameValue] = useState('')
  const importRef = useRef<HTMLInputElement>(null)

  // Refresh saves list whenever saveId changes (after a save)
  useEffect(() => {
    setSaves(loadSaves())
  }, [saveId])

  const refresh = () => setSaves(loadSaves())

  const handleLoad = (s: typeof saves[0]) => {
    if (isDirty && !confirm('Unsaved changes will be lost. Continue?')) return
    fsDispatch({ type: 'SET_FILES', files: s.files })
    pgDispatch({ type: 'LOAD_PLAYGROUND', name: s.name, saveId: s.id, files: s.files })
  }

  const handleDelete = (id: string) => {
    if (!confirm('Delete this save?')) return
    deleteSave(id)
    refresh()
  }

  const handleRename = (id: string) => {
    if (renameValue.trim()) {
      renameSave(id, renameValue.trim())
      refresh()
    }
    setRenamingId(null)
  }

  const handleNew = () => {
    if (isDirty && !confirm('Unsaved changes will be lost. Start new playground?')) return
    fsDispatch({ type: 'SET_FILES', files: { 'App.tsx': 'export default function App() {\n  return <div>New Playground</div>\n}' } })
    pgDispatch({ type: 'NEW_PLAYGROUND' })
  }

  const handleImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    try {
      const data = await importPlayground(file)
      if (isDirty && !confirm('Unsaved changes will be lost. Import?')) return
      fsDispatch({ type: 'SET_FILES', files: data.files })
      pgDispatch({ type: 'LOAD_PLAYGROUND', name: data.name, saveId: null, files: data.files })
    } catch (err) {
      alert((err as Error).message)
    }
    e.target.value = ''
  }

  return (
    <div className="p-3">
      <h3 className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-3">Saves</h3>

      <div className="flex gap-1 mb-3">
        <button onClick={handleNew} className="flex-1 text-[10px] px-2 py-1 rounded bg-zinc-800 text-zinc-400 hover:text-zinc-200 hover:bg-zinc-700">
          New
        </button>
        <button onClick={save} className="flex-1 text-[10px] px-2 py-1 rounded bg-zinc-800 text-zinc-400 hover:text-zinc-200 hover:bg-zinc-700">
          Save
        </button>
        <button onClick={() => exportPlayground(name, files)} className="flex-1 text-[10px] px-2 py-1 rounded bg-zinc-800 text-zinc-400 hover:text-zinc-200 hover:bg-zinc-700">
          Export
        </button>
        <button onClick={() => importRef.current?.click()} className="flex-1 text-[10px] px-2 py-1 rounded bg-zinc-800 text-zinc-400 hover:text-zinc-200 hover:bg-zinc-700">
          Import
        </button>
        <input ref={importRef} type="file" accept=".json" onChange={handleImport} className="hidden" />
      </div>

      <div className="space-y-1">
        {saves.length === 0 && (
          <div className="text-[10px] text-zinc-600 text-center py-4">No saved playgrounds</div>
        )}
        {saves.map(s => (
          <div key={s.id} className="flex items-center justify-between p-2 rounded bg-zinc-800/50 hover:bg-zinc-800 group">
            {renamingId === s.id ? (
              <input
                autoFocus
                value={renameValue}
                onChange={e => setRenameValue(e.target.value)}
                onKeyDown={e => { if (e.key === 'Enter') handleRename(s.id); if (e.key === 'Escape') setRenamingId(null) }}
                onBlur={() => handleRename(s.id)}
                className="bg-zinc-700 text-xs text-zinc-200 px-1 py-0.5 rounded border border-zinc-600 outline-none flex-1 mr-2"
              />
            ) : (
              <button onClick={() => handleLoad(s)} className="text-left flex-1 min-w-0">
                <div className="text-xs text-zinc-200 truncate">{s.name}</div>
                <div className="text-[10px] text-zinc-600">
                  {new Date(s.updatedAt).toLocaleDateString()} · {Object.keys(s.files).length} files
                </div>
              </button>
            )}
            <div className="hidden group-hover:flex items-center gap-1.5 ml-2">
              <button
                onClick={() => { setRenamingId(s.id); setRenameValue(s.name) }}
                className="text-zinc-500 hover:text-zinc-200 hover:bg-zinc-700 text-xs w-6 h-6 flex items-center justify-center rounded transition-colors"
                title="Rename"
              >
                ✎
              </button>
              <button
                onClick={() => handleDelete(s.id)}
                className="text-zinc-500 hover:text-red-400 hover:bg-red-500/10 text-xs w-6 h-6 flex items-center justify-center rounded transition-colors"
                title="Delete"
              >
                ✕
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
