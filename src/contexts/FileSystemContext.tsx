import { createContext, useContext, useReducer, type ReactNode } from 'react'
import { VALID_FILENAME, MAX_FILES } from '../types'
import { DEFAULT_CODE } from '../defaultCode'

interface FileSystemState {
  files: Record<string, string>
  activeFile: string
  openTabs: string[]
}

type FileSystemAction =
  | { type: 'SET_FILES'; files: Record<string, string>; activeFile?: string; openTabs?: string[] }
  | { type: 'UPDATE_FILE'; name: string; content: string }
  | { type: 'CREATE_FILE'; name: string; content?: string }
  | { type: 'DELETE_FILE'; name: string }
  | { type: 'RENAME_FILE'; oldName: string; newName: string }
  | { type: 'SET_ACTIVE'; name: string }
  | { type: 'OPEN_TAB'; name: string }
  | { type: 'CLOSE_TAB'; name: string }

function validateFilename(name: string, existing: Record<string, string>): string | null {
  if (!VALID_FILENAME.test(name)) return 'Invalid filename. Use alphanumeric, hyphens, underscores with .tsx/.ts/.css extension.'
  if (name in existing) return 'File already exists.'
  if (Object.keys(existing).length >= MAX_FILES) return `Maximum ${MAX_FILES} files reached.`
  return null
}

function reducer(state: FileSystemState, action: FileSystemAction): FileSystemState {
  switch (action.type) {
    case 'SET_FILES': {
      const openTabs = action.openTabs ?? ['App.tsx']
      const activeFile = action.activeFile ?? 'App.tsx'
      return { files: action.files, activeFile, openTabs }
    }
    case 'UPDATE_FILE':
      if (!(action.name in state.files)) return state
      return { ...state, files: { ...state.files, [action.name]: action.content } }
    case 'CREATE_FILE': {
      const err = validateFilename(action.name, state.files)
      if (err) return state // caller should validate first for error messages
      const content = action.content ?? (action.name.endsWith('.css') ? '' : 'export default function Component() {\n  return <div>New Component</div>\n}')
      const files = { ...state.files, [action.name]: content }
      const openTabs = [...state.openTabs, action.name]
      return { ...state, files, openTabs, activeFile: action.name }
    }
    case 'DELETE_FILE': {
      if (action.name === 'App.tsx') return state
      const { [action.name]: _, ...files } = state.files
      const openTabs = state.openTabs.filter(t => t !== action.name)
      const activeFile = state.activeFile === action.name ? 'App.tsx' : state.activeFile
      return { files, openTabs, activeFile }
    }
    case 'RENAME_FILE': {
      if (action.oldName === 'App.tsx') return state
      const err = validateFilename(action.newName, state.files)
      if (err) return state
      const { [action.oldName]: content, ...rest } = state.files
      const files = { ...rest, [action.newName]: content }
      const openTabs = state.openTabs.map(t => t === action.oldName ? action.newName : t)
      const activeFile = state.activeFile === action.oldName ? action.newName : state.activeFile
      return { files, openTabs, activeFile }
    }
    case 'SET_ACTIVE':
      if (!(action.name in state.files)) return state
      return {
        ...state,
        activeFile: action.name,
        openTabs: state.openTabs.includes(action.name) ? state.openTabs : [...state.openTabs, action.name],
      }
    case 'OPEN_TAB':
      if (state.openTabs.includes(action.name)) return state
      return { ...state, openTabs: [...state.openTabs, action.name] }
    case 'CLOSE_TAB': {
      if (action.name === 'App.tsx') return state
      const openTabs = state.openTabs.filter(t => t !== action.name)
      const activeFile = state.activeFile === action.name ? (openTabs[openTabs.length - 1] ?? 'App.tsx') : state.activeFile
      return { ...state, openTabs, activeFile }
    }
    default:
      return state
  }
}

const defaultState: FileSystemState = {
  files: { 'App.tsx': DEFAULT_CODE },
  activeFile: 'App.tsx',
  openTabs: ['App.tsx'],
}

interface FileSystemContextValue extends FileSystemState {
  dispatch: React.Dispatch<FileSystemAction>
  validateFilename: (name: string) => string | null
}

const FileSystemContext = createContext<FileSystemContextValue | null>(null)

export function FileSystemProvider({ children, initialState }: { children: ReactNode; initialState?: Partial<FileSystemState> }) {
  const [state, dispatch] = useReducer(reducer, {
    ...defaultState,
    ...initialState,
    files: initialState?.files ?? defaultState.files,
  })

  const validate = (name: string) => validateFilename(name, state.files)

  return (
    <FileSystemContext.Provider value={{ ...state, dispatch, validateFilename: validate }}>
      {children}
    </FileSystemContext.Provider>
  )
}

export function useFileSystem() {
  const ctx = useContext(FileSystemContext)
  if (!ctx) throw new Error('useFileSystem must be used within FileSystemProvider')
  return ctx
}
