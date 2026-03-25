import { useRef } from 'react'
import { useFileSystem } from '../contexts/FileSystemContext'

export default function EditorTabs() {
  const { openTabs, activeFile, dispatch } = useFileSystem()
  const scrollRef = useRef<HTMLDivElement>(null)

  const scroll = (dir: 'left' | 'right') => {
    scrollRef.current?.scrollBy({ left: dir === 'left' ? -120 : 120, behavior: 'smooth' })
  }

  return (
    <div className="flex items-center bg-zinc-900/50 border-b border-zinc-800 shrink-0">
      <button onClick={() => scroll('left')} className="px-1 text-zinc-600 hover:text-zinc-300 text-[10px] shrink-0">◀</button>
      <div ref={scrollRef} className="flex items-center overflow-x-auto flex-1 scrollbar-none">
        {openTabs.map(name => (
          <div
            key={name}
            className={`flex items-center gap-1.5 px-3 py-1.5 text-xs cursor-pointer border-r border-zinc-800 shrink-0 ${
              activeFile === name
                ? 'bg-zinc-800 text-zinc-200'
                : 'text-zinc-500 hover:text-zinc-300 hover:bg-zinc-800/50'
            }`}
            onClick={() => dispatch({ type: 'SET_ACTIVE', name })}
          >
            <span className={name.endsWith('.css') ? 'text-blue-400' : 'text-yellow-400'}>
              {name.endsWith('.css') ? '#' : '⟨⟩'}
            </span>
            <span>{name}</span>
            {name !== 'App.tsx' && (
              <button
                onClick={e => { e.stopPropagation(); dispatch({ type: 'CLOSE_TAB', name }) }}
                className="ml-1 text-zinc-600 hover:text-zinc-300 text-[10px]"
              >
                ✕
              </button>
            )}
          </div>
        ))}
      </div>
      <button onClick={() => scroll('right')} className="px-1 text-zinc-600 hover:text-zinc-300 text-[10px] shrink-0">▶</button>
    </div>
  )
}
