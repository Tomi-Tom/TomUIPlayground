import { createContext, useContext, useReducer, type ReactNode } from 'react'
import type { DrawerType, LayoutOrientation } from '../types'

interface LayoutState {
  splitRatio: number // 0-1, fraction for editor
  orientation: LayoutOrientation
  activeDrawer: DrawerType
  consoleOpen: boolean
  consoleHeight: number // px
}

type LayoutAction =
  | { type: 'SET_SPLIT_RATIO'; ratio: number }
  | { type: 'SET_ORIENTATION'; orientation: LayoutOrientation }
  | { type: 'TOGGLE_ORIENTATION' }
  | { type: 'SET_DRAWER'; drawer: DrawerType }
  | { type: 'TOGGLE_DRAWER'; drawer: DrawerType }
  | { type: 'TOGGLE_CONSOLE' }
  | { type: 'SET_CONSOLE_HEIGHT'; height: number }
  | { type: 'RESTORE'; state: Partial<LayoutState> }

function reducer(state: LayoutState, action: LayoutAction): LayoutState {
  switch (action.type) {
    case 'SET_SPLIT_RATIO':
      return { ...state, splitRatio: Math.max(0.15, Math.min(0.85, action.ratio)) }
    case 'SET_ORIENTATION':
      return { ...state, orientation: action.orientation }
    case 'TOGGLE_ORIENTATION':
      return { ...state, orientation: state.orientation === 'horizontal' ? 'vertical' : 'horizontal' }
    case 'SET_DRAWER':
      return { ...state, activeDrawer: action.drawer }
    case 'TOGGLE_DRAWER':
      return { ...state, activeDrawer: state.activeDrawer === action.drawer ? null : action.drawer }
    case 'TOGGLE_CONSOLE':
      return { ...state, consoleOpen: !state.consoleOpen }
    case 'SET_CONSOLE_HEIGHT':
      return { ...state, consoleHeight: Math.max(80, Math.min(400, action.height)) }
    case 'RESTORE':
      return { ...state, ...action.state }
    default:
      return state
  }
}

const defaultState: LayoutState = {
  splitRatio: 0.5,
  orientation: 'horizontal',
  activeDrawer: null,
  consoleOpen: false,
  consoleHeight: 150,
}

const LayoutContext = createContext<{ state: LayoutState; dispatch: React.Dispatch<LayoutAction> } | null>(null)

export function LayoutProvider({ children, initialState }: { children: ReactNode; initialState?: Partial<LayoutState> }) {
  const [state, dispatch] = useReducer(reducer, { ...defaultState, ...initialState })
  return (
    <LayoutContext.Provider value={{ state, dispatch }}>
      {children}
    </LayoutContext.Provider>
  )
}

export function useLayout() {
  const ctx = useContext(LayoutContext)
  if (!ctx) throw new Error('useLayout must be used within LayoutProvider')
  return ctx
}
