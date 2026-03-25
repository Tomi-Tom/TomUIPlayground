export interface PlaygroundFile {
  content: string
  language: 'typescript' | 'css'
}

export interface SaveSlot {
  id: string
  name: string
  files: Record<string, string>
  createdAt: number
  updatedAt: number
}

export interface ConsoleEntry {
  id: number
  level: 'log' | 'warn' | 'error' | 'info'
  args: string[]
  timestamp: number
}

export type DrawerType = 'files' | 'snippets' | 'saves' | 'settings' | null

export type LayoutOrientation = 'horizontal' | 'vertical'

export interface Snippet {
  name: string
  category: 'Layout' | 'Forms' | 'Navigation' | 'Data Display' | 'Feedback'
  description: string
  files: Record<string, string>
}

// Filename validation: alphanumeric + hyphens/underscores, ends with .tsx/.ts/.css
export const VALID_FILENAME = /^[a-zA-Z0-9_-]+\.(tsx|ts|css)$/
export const MAX_FILES = 20
export const MAX_SAVES = 30
export const STORAGE_WARNING_BYTES = 4.5 * 1024 * 1024
