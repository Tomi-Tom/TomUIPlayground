import { useCallback, useRef, type ReactNode } from 'react'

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

  const handleMouseDown = useCallback(
    (e: React.MouseEvent) => {
      e.preventDefault()
      const container = containerRef.current
      if (!container) return

      const rect = container.getBoundingClientRect()

      const onMouseMove = (ev: MouseEvent) => {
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
      }

      document.addEventListener('mousemove', onMouseMove)
      document.addEventListener('mouseup', onMouseUp)
      document.body.style.cursor = direction === 'horizontal' ? 'col-resize' : 'row-resize'
      document.body.style.userSelect = 'none'
    },
    [direction, onRatioChange, minRatio, maxRatio],
  )

  const isHorizontal = direction === 'horizontal'
  const firstStyle = isHorizontal ? { width: `${ratio * 100}%` } : { height: `${ratio * 100}%` }
  const secondStyle = isHorizontal ? { width: `${(1 - ratio) * 100}%` } : { height: `${(1 - ratio) * 100}%` }

  return (
    <div
      ref={containerRef}
      className={`flex ${isHorizontal ? 'flex-row' : 'flex-col'} flex-1 min-h-0 min-w-0`}
    >
      <div className="min-h-0 min-w-0 overflow-hidden" style={firstStyle}>
        {first}
      </div>
      <div
        onMouseDown={handleMouseDown}
        className={`shrink-0 ${
          isHorizontal
            ? 'w-1 cursor-col-resize hover:bg-blue-500/50'
            : 'h-1 cursor-row-resize hover:bg-blue-500/50'
        } bg-zinc-800 transition-colors`}
      />
      <div className="min-h-0 min-w-0 overflow-hidden" style={secondStyle}>
        {second}
      </div>
    </div>
  )
}
