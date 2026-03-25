import { useState } from 'react'
import { SNIPPETS } from '../data/snippets'
import { useFileSystem } from '../contexts/FileSystemContext'
import { usePlayground } from '../contexts/PlaygroundContext'
import type { Snippet } from '../types'

const CATEGORIES = ['Layout', 'Forms', 'Navigation', 'Data Display', 'Feedback'] as const

export default function SnippetBrowser() {
  const [activeCategory, setActiveCategory] = useState<string>('Layout')
  const { dispatch: fsDispatch } = useFileSystem()
  const { isDirty, dispatch: pgDispatch } = usePlayground()

  const filtered = SNIPPETS.filter(s => s.category === activeCategory)

  const loadSnippet = (snippet: Snippet) => {
    if (isDirty && !confirm('You have unsaved changes. Load this snippet anyway?')) return
    fsDispatch({ type: 'SET_FILES', files: snippet.files })
    pgDispatch({ type: 'LOAD_PLAYGROUND', name: snippet.name, saveId: null, files: snippet.files })
  }

  return (
    <div className="p-3">
      <h3 className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-3">Snippets</h3>
      <div className="flex flex-wrap gap-1 mb-3">
        {CATEGORIES.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-2 py-0.5 text-[10px] rounded-full ${
              activeCategory === cat
                ? 'bg-blue-500/20 text-blue-400'
                : 'text-zinc-500 hover:text-zinc-300 hover:bg-zinc-800'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>
      <div className="space-y-2">
        {filtered.map(snippet => (
          <button
            key={snippet.name}
            onClick={() => loadSnippet(snippet)}
            className="w-full text-left p-2 rounded bg-zinc-800/50 hover:bg-zinc-800 transition-colors"
          >
            <div className="text-xs text-zinc-200">{snippet.name}</div>
            <div className="text-[10px] text-zinc-500 mt-0.5">{snippet.description}</div>
            <div className="text-[10px] text-zinc-600 mt-1">
              {Object.keys(snippet.files).length} file{Object.keys(snippet.files).length > 1 ? 's' : ''}
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}
