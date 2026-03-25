import { useCallback, useRef, useState, type ReactNode } from 'react'

interface ResizablePanelProps {
  direction: 'horizontal' | 'vertical'
  ratio: number
  onRatioChange: (ratio: number) => void
  first: ReactNode
  second: ReactNode
  minRatio?: number
  maxRatio?: number
}

export default function ResizablePanel({
  direction,
  ratio,
  onRatioChange,
  first,
  second,
  minRatio = 0.15,
  maxRatio = 0.85,
}: ResizablePanelProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [dragging, setDragging] = useState(false)

  const handleMouseDown = useCallback(
    (e: React.MouseEvent) => {
      e.preventDefault()
      const container = containerRef.current
      if (!container) return

      setDragging(true)

      const onMouseMove = (ev: MouseEvent) => {
        const rect = container.getBoundingClientRect()
        const pos = direction === 'horizontal'
          ? (ev.clientX - rect.left) / rect.width
          : (ev.clientY - rect.top) / rect.height
        onRatioChange(Math.max(minRatio, Math.min(maxRatio, pos)))
      }

      const onMouseUp = () => {
        document.removeEventListener('mousemove', onMouseMove)
        document.removeEventListener('mouseup', onMouseUp)
        document.body.style.cursor = ''
        document.body.style.userSelect = ''
        setDragging(false)
      }

      document.addEventListener('mousemove', onMouseMove)
      document.addEventListener('mouseup', onMouseUp)
      document.body.style.cursor = direction === 'horizontal' ? 'col-resize' : 'row-resize'
      document.body.style.userSelect = 'none'
    },
    [direction, onRatioChange, minRatio, maxRatio],
  )

  const isHorizontal = direction === 'horizontal'

  return (
    <div
      ref={containerRef}
      className={`flex ${isHorizontal ? 'flex-row' : 'flex-col'} flex-1 min-h-0 min-w-0 relative`}
    >
      <div
        className="min-h-0 min-w-0 overflow-hidden relative"
        style={isHorizontal ? { width: `calc(${ratio * 100}% - 2px)` } : { height: `calc(${ratio * 100}% - 2px)` }}
      >
        {first}
        {dragging && <div className="absolute inset-0 z-10" />}
      </div>
      <div
        onMouseDown={handleMouseDown}
        className={`shrink-0 relative group ${
          isHorizontal
            ? 'w-1 cursor-col-resize'
            : 'h-1 cursor-row-resize'
        } bg-zinc-800`}
      >
        {/* Larger invisible hit area */}
        <div className={`absolute ${
          isHorizontal
            ? '-left-1.5 -right-1.5 top-0 bottom-0 cursor-col-resize'
            : '-top-1.5 -bottom-1.5 left-0 right-0 cursor-row-resize'
        } z-10`} />
        {/* Visible hover indicator */}
        <div className={`absolute ${
          isHorizontal
            ? 'inset-0 group-hover:bg-blue-500/60'
            : 'inset-0 group-hover:bg-blue-500/60'
        } transition-colors ${dragging ? 'bg-blue-500/60' : ''}`} />
      </div>
      <div
        className="min-h-0 min-w-0 overflow-hidden relative"
        style={isHorizontal ? { width: `calc(${(1 - ratio) * 100}% - 2px)` } : { height: `calc(${(1 - ratio) * 100}% - 2px)` }}
      >
        {second}
        {dragging && <div className="absolute inset-0 z-10" />}
      </div>
    </div>
  )
}
