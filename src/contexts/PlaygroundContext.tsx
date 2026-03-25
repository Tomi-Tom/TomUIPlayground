import { createContext, useContext, useReducer, useCallback, useEffect, useRef, type ReactNode } from 'react'
import { useFileSystem } from './FileSystemContext'
import { useLayout } from './LayoutContext'
import { saveAutoSave, isStorageNearFull, createSave, updateSave, type AutoSaveState } from '../utils/storage'

interface PlaygroundState {
  name: string
  saveId: string | null
  isDirty: boolean
  savedSnapshot: Record<string, string> | null
  storageWarning: boolean
}

type PlaygroundAction =
  | { type: 'SET_NAME'; name: string }
  | { type: 'MARK_SAVED'; saveId: string; snapshot: Record<string, string> }
  | { type: 'SET_DIRTY'; dirty: boolean }
  | { type: 'NEW_PLAYGROUND' }
  | { type: 'LOAD_PLAYGROUND'; name: string; saveId: string | null; files: Record<string, string> }
  | { type: 'SET_STORAGE_WARNING'; warning: boolean }

function reducer(state: PlaygroundState, action: PlaygroundAction): PlaygroundState {
  switch (action.type) {
    case 'SET_NAME':
      return { ...state, name: action.name }
    case 'MARK_SAVED':
      return { ...state, isDirty: false, saveId: action.saveId, savedSnapshot: action.snapshot }
    case 'SET_DIRTY':
      return { ...state, isDirty: action.dirty }
    case 'NEW_PLAYGROUND':
      return { name: 'Untitled', saveId: null, isDirty: false, savedSnapshot: null, storageWarning: false }
    case 'LOAD_PLAYGROUND':
      return { ...state, name: action.name, saveId: action.saveId, isDirty: false, savedSnapshot: { ...action.files } }
    case 'SET_STORAGE_WARNING':
      return { ...state, storageWarning: action.warning }
    default:
      return state
  }
}

const defaultState: PlaygroundState = {
  name: 'Untitled',
  saveId: null,
  isDirty: false,
  savedSnapshot: null,
  storageWarning: false,
}

interface PlaygroundContextValue extends PlaygroundState {
  dispatch: React.Dispatch<PlaygroundAction>
  save: () => void
}

const PlaygroundContext = createContext<PlaygroundContextValue | null>(null)

export function PlaygroundProvider({ children }: { children: ReactNode }) {
  const fs = useFileSystem()
  const { state: layout } = useLayout()
  const [state, dispatch] = useReducer(reducer, defaultState)
  const debounceRef = useRef<ReturnType<typeof setTimeout>>(null)

  // Auto-save debounced
  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current)
    debounceRef.current = setTimeout(() => {
      const autoState: AutoSaveState = {
        files: fs.files,
        activeFile: fs.activeFile,
        openTabs: fs.openTabs,
        splitRatio: layout.splitRatio,
        orientation: layout.orientation,
        consoleHeight: layout.consoleHeight,
        playgroundName: state.name,
      }
      saveAutoSave(autoState)
      dispatch({ type: 'SET_STORAGE_WARNING', warning: isStorageNearFull() })
    }, 1000)
    return () => { if (debounceRef.current) clearTimeout(debounceRef.current) }
  }, [fs.files, fs.activeFile, fs.openTabs, layout.splitRatio, layout.orientation, layout.consoleHeight, state.name])

  // Dirty state tracking
  useEffect(() => {
    if (!state.savedSnapshot) {
      dispatch({ type: 'SET_DIRTY', dirty: false })
      return
    }
    const currentKeys = Object.keys(fs.files).sort()
    const savedKeys = Object.keys(state.savedSnapshot).sort()
    if (currentKeys.length !== savedKeys.length || currentKeys.some((k, i) => k !== savedKeys[i])) {
      dispatch({ type: 'SET_DIRTY', dirty: true })
      return
    }
    const dirty = currentKeys.some(k => fs.files[k] !== state.savedSnapshot![k])
    dispatch({ type: 'SET_DIRTY', dirty })
  }, [fs.files, state.savedSnapshot])

  const save = useCallback(() => {
    const name = state.name === 'Untitled' ? prompt('Playground name:') ?? 'Untitled' : state.name
    if (name === 'Untitled') return
    try {
      if (state.saveId) {
        updateSave(state.saveId, fs.files)
        dispatch({ type: 'MARK_SAVED', saveId: state.saveId, snapshot: { ...fs.files } })
      } else {
        const slot = createSave(name, fs.files)
        dispatch({ type: 'SET_NAME', name })
        dispatch({ type: 'MARK_SAVED', saveId: slot.id, snapshot: { ...fs.files } })
      }
    } catch (e) {
      alert((e as Error).message)
    }
  }, [state.name, state.saveId, fs.files])

  return (
    <PlaygroundContext.Provider value={{ ...state, dispatch, save }}>
      {children}
    </PlaygroundContext.Provider>
  )
}

export function usePlayground() {
  const ctx = useContext(PlaygroundContext)
  if (!ctx) throw new Error('usePlayground must be used within PlaygroundProvider')
  return ctx
}
