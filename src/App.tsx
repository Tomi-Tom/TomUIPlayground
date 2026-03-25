import { useState, useCallback, useMemo } from 'react'
import { FileSystemProvider, useFileSystem } from './contexts/FileSystemContext'
import { LayoutProvider, useLayout } from './contexts/LayoutContext'
import { PlaygroundProvider, usePlayground } from './contexts/PlaygroundContext'
import { loadAutoSave } from './utils/storage'
import { useKeyboardShortcuts } from './hooks/useKeyboardShortcuts'
import Header from './components/Header'
import ActivityBar from './components/ActivityBar'
import Drawer from './components/Drawer'
import FileExplorer from './components/FileExplorer'
import SnippetBrowser from './components/SnippetBrowser'
import SavesBrowser from './components/SavesBrowser'
import EditorPanel from './components/EditorPanel'
import PreviewPanel from './components/PreviewPanel'
import ResizablePanel from './components/ResizablePanel'
import ConsolePanel from './components/ConsolePanel'
import QuickOpen from './components/QuickOpen'
import type { ConsoleEntry } from './types'

// Restore auto-save state (run once at module level)
const restored = loadAutoSave()

function SettingsPanel() {
  return (
    <div className="p-3">
      <h3 className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-3">Settings</h3>
      <p className="text-[10px] text-zinc-500">Settings coming soon.</p>
    </div>
  )
}

function AppShell() {
  const { state: layout, dispatch: layoutDispatch } = useLayout()
  const { save, storageWarning } = usePlayground()
  const [quickOpenVisible, setQuickOpenVisible] = useState(false)
  const [consoleEntries, setConsoleEntries] = useState<ConsoleEntry[]>([])
  const [entryId, setEntryId] = useState(0)

  const handleConsoleMessage = useCallback((msg: { level: string; args: string[] }) => {
    setEntryId(prev => prev + 1)
    setConsoleEntries(prev => [...prev, {
      id: entryId,
      level: msg.level as ConsoleEntry['level'],
      args: msg.args,
      timestamp: Date.now(),
    }])
  }, [entryId])

  const handleStatusChange = useCallback((ok: boolean, message: string) => {
    if (!ok) {
      setEntryId(prev => prev + 1)
      setConsoleEntries(prev => [...prev, {
        id: entryId,
        level: 'error',
        args: [message],
        timestamp: Date.now(),
      }])
    }
  }, [entryId])

  const clearConsole = useCallback(() => setConsoleEntries([]), [])

  const shortcuts = useMemo(() => ({
    onSave: () => save(),
    onQuickOpen: () => setQuickOpenVisible(v => !v),
    onToggleDrawer: () => layoutDispatch({ type: 'TOGGLE_DRAWER', drawer: 'files' }),
    onToggleConsole: () => layoutDispatch({ type: 'TOGGLE_CONSOLE' }),
    onToggleOrientation: () => layoutDispatch({ type: 'TOGGLE_ORIENTATION' }),
  }), [save, layoutDispatch])

  useKeyboardShortcuts(shortcuts)

  const drawerContent = (() => {
    switch (layout.activeDrawer) {
      case 'files': return <FileExplorer />
      case 'snippets': return <SnippetBrowser />
      case 'saves': return <SavesBrowser />
      case 'settings': return <SettingsPanel />
      default: return null
    }
  })()

  return (
    <div className="h-screen w-screen flex flex-col bg-zinc-950 text-white overflow-hidden">
      {storageWarning && (
        <div className="px-4 py-1.5 bg-yellow-500/10 border-b border-yellow-500/20 text-xs text-yellow-400 flex items-center justify-between">
          <span>Storage is nearly full. Export and delete old saves to free space.</span>
          <button onClick={() => layoutDispatch({ type: 'TOGGLE_DRAWER', drawer: 'saves' })} className="underline">
            Manage saves
          </button>
        </div>
      )}
      <Header />
      <div className="flex flex-1 min-h-0 relative">
        <ActivityBar />
        <Drawer>{drawerContent}</Drawer>
        <div className="flex flex-col flex-1 min-h-0 min-w-0">
          <ResizablePanel
            direction={layout.orientation}
            ratio={layout.splitRatio}
            onRatioChange={r => layoutDispatch({ type: 'SET_SPLIT_RATIO', ratio: r })}
            first={<EditorPanel />}
            second={
              <PreviewPanel
                onConsoleMessage={handleConsoleMessage}
                onStatusChange={handleStatusChange}
              />
            }
          />
          <ConsolePanel entries={consoleEntries} onClear={clearConsole} />
        </div>
      </div>
      <QuickOpen open={quickOpenVisible} onClose={() => setQuickOpenVisible(false)} />
    </div>
  )
}

export default function App() {
  return (
    <LayoutProvider initialState={restored ? {
      splitRatio: restored.splitRatio,
      orientation: restored.orientation,
      consoleHeight: restored.consoleHeight,
    } : undefined}>
      <FileSystemProvider initialState={restored ? {
        files: restored.files,
        activeFile: restored.activeFile,
        openTabs: restored.openTabs,
      } : undefined}>
        <PlaygroundProvider>
          <AppShell />
        </PlaygroundProvider>
      </FileSystemProvider>
    </LayoutProvider>
  )
}
