import type { SaveSlot } from '../types'
import { MAX_SAVES, STORAGE_WARNING_BYTES } from '../types'

const AUTOSAVE_KEY = 'tom-playground-autosave'
const SAVES_KEY = 'tom-playground-saves'

// --- Auto-save ---

export interface AutoSaveState {
  files: Record<string, string>
  activeFile: string
  openTabs: string[]
  splitRatio: number
  orientation: 'horizontal' | 'vertical'
  consoleHeight: number
  playgroundName: string
}

export function loadAutoSave(): AutoSaveState | null {
  try {
    const raw = localStorage.getItem(AUTOSAVE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export function saveAutoSave(state: AutoSaveState): void {
  try {
    localStorage.setItem(AUTOSAVE_KEY, JSON.stringify(state))
  } catch {
    // localStorage full — silently fail, user will see warning via getStorageUsage
  }
}

// --- Named Saves ---

export function loadSaves(): SaveSlot[] {
  try {
    const raw = localStorage.getItem(SAVES_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

function writeSaves(saves: SaveSlot[]): void {
  localStorage.setItem(SAVES_KEY, JSON.stringify(saves))
}

export function createSave(name: string, files: Record<string, string>): SaveSlot {
  const saves = loadSaves()
  if (saves.length >= MAX_SAVES) {
    throw new Error(`Maximum ${MAX_SAVES} saves reached. Delete some saves or export them first.`)
  }
  const slot: SaveSlot = {
    id: crypto.randomUUID(),
    name,
    files,
    createdAt: Date.now(),
    updatedAt: Date.now(),
  }
  writeSaves([slot, ...saves])
  return slot
}

export function updateSave(id: string, files: Record<string, string>): void {
  const saves = loadSaves()
  const idx = saves.findIndex(s => s.id === id)
  if (idx === -1) throw new Error('Save not found')
  saves[idx] = { ...saves[idx], files, updatedAt: Date.now() }
  writeSaves(saves)
}

export function renameSave(id: string, name: string): void {
  const saves = loadSaves()
  const idx = saves.findIndex(s => s.id === id)
  if (idx === -1) throw new Error('Save not found')
  saves[idx] = { ...saves[idx], name, updatedAt: Date.now() }
  writeSaves(saves)
}

export function deleteSave(id: string): void {
  const saves = loadSaves().filter(s => s.id !== id)
  writeSaves(saves)
}

// --- Export / Import ---

export function exportPlayground(name: string, files: Record<string, string>): void {
  const data = JSON.stringify({ name, files }, null, 2)
  const blob = new Blob([data], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `${name || 'playground'}.json`
  a.click()
  URL.revokeObjectURL(url)
}

export function importPlayground(file: File): Promise<{ name: string; files: Record<string, string> }> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => {
      try {
        const data = JSON.parse(reader.result as string)
        if (!data.files || typeof data.files !== 'object') {
          throw new Error('Invalid playground file: missing "files" object')
        }
        resolve({ name: data.name || 'Imported', files: data.files })
      } catch (e) {
        reject(e)
      }
    }
    reader.onerror = () => reject(new Error('Failed to read file'))
    reader.readAsText(file)
  })
}

// --- Storage usage ---

export function getStorageUsage(): number {
  let total = 0
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i)!
    total += localStorage.getItem(key)!.length * 2 // UTF-16
  }
  return total
}

export function isStorageNearFull(): boolean {
  return getStorageUsage() > STORAGE_WARNING_BYTES
}
