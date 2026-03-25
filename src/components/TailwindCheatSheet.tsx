import { useEffect, useRef } from 'react'

interface TailwindCheatSheetProps {
  open: boolean
  onClose: () => void
}

const SECTIONS: { title: string; items: { tw: string; css: string; desc: string }[] }[] = [
  {
    title: 'Layout',
    items: [
      { tw: 'flex', css: 'display: flex', desc: 'Flex container' },
      { tw: 'grid', css: 'display: grid', desc: 'Grid container' },
      { tw: 'hidden', css: 'display: none', desc: 'Hide element' },
      { tw: 'block', css: 'display: block', desc: 'Block element' },
      { tw: 'inline', css: 'display: inline', desc: 'Inline element' },
      { tw: 'relative', css: 'position: relative', desc: 'Relative positioning' },
      { tw: 'absolute', css: 'position: absolute', desc: 'Absolute positioning' },
      { tw: 'fixed', css: 'position: fixed', desc: 'Fixed to viewport' },
      { tw: 'sticky', css: 'position: sticky', desc: 'Sticky positioning' },
      { tw: 'inset-0', css: 'top/right/bottom/left: 0', desc: 'Fill parent' },
      { tw: 'z-10', css: 'z-index: 10', desc: 'Stack order (0-50)' },
      { tw: 'overflow-hidden', css: 'overflow: hidden', desc: 'Clip overflow' },
      { tw: 'overflow-auto', css: 'overflow: auto', desc: 'Scroll if needed' },
    ],
  },
  {
    title: 'Flexbox',
    items: [
      { tw: 'flex-row', css: 'flex-direction: row', desc: 'Horizontal (default)' },
      { tw: 'flex-col', css: 'flex-direction: column', desc: 'Vertical' },
      { tw: 'flex-wrap', css: 'flex-wrap: wrap', desc: 'Allow wrapping' },
      { tw: 'flex-1', css: 'flex: 1 1 0%', desc: 'Grow and shrink' },
      { tw: 'grow', css: 'flex-grow: 1', desc: 'Allow growing' },
      { tw: 'shrink-0', css: 'flex-shrink: 0', desc: 'Prevent shrinking' },
      { tw: 'items-center', css: 'align-items: center', desc: 'Center cross axis' },
      { tw: 'items-start', css: 'align-items: flex-start', desc: 'Start cross axis' },
      { tw: 'justify-center', css: 'justify-content: center', desc: 'Center main axis' },
      { tw: 'justify-between', css: 'justify-content: space-between', desc: 'Space between' },
      { tw: 'justify-end', css: 'justify-content: flex-end', desc: 'End main axis' },
      { tw: 'gap-{n}', css: 'gap: {n*0.25}rem', desc: 'Gap between items' },
    ],
  },
  {
    title: 'Grid',
    items: [
      { tw: 'grid-cols-{n}', css: 'grid-template-columns: repeat(n, 1fr)', desc: 'N equal columns' },
      { tw: 'grid-rows-{n}', css: 'grid-template-rows: repeat(n, 1fr)', desc: 'N equal rows' },
      { tw: 'col-span-{n}', css: 'grid-column: span n', desc: 'Span N columns' },
      { tw: 'row-span-{n}', css: 'grid-row: span n', desc: 'Span N rows' },
      { tw: 'place-items-center', css: 'place-items: center', desc: 'Center grid items' },
    ],
  },
  {
    title: 'Spacing',
    items: [
      { tw: 'p-{n}', css: 'padding: {n*0.25}rem', desc: 'Padding all sides' },
      { tw: 'px-{n}', css: 'padding-left/right: {n*0.25}rem', desc: 'Horizontal padding' },
      { tw: 'py-{n}', css: 'padding-top/bottom: {n*0.25}rem', desc: 'Vertical padding' },
      { tw: 'pt/pr/pb/pl-{n}', css: 'padding-{side}: {n*0.25}rem', desc: 'Single side padding' },
      { tw: 'm-{n}', css: 'margin: {n*0.25}rem', desc: 'Margin all sides' },
      { tw: 'mx-auto', css: 'margin-left/right: auto', desc: 'Center horizontally' },
      { tw: 'space-x-{n}', css: '> * + * { margin-left: {n*0.25}rem }', desc: 'Horizontal spacing' },
      { tw: 'space-y-{n}', css: '> * + * { margin-top: {n*0.25}rem }', desc: 'Vertical spacing' },
    ],
  },
  {
    title: 'Sizing',
    items: [
      { tw: 'w-{n}', css: 'width: {n*0.25}rem', desc: 'Fixed width' },
      { tw: 'w-full', css: 'width: 100%', desc: 'Full width' },
      { tw: 'w-screen', css: 'width: 100vw', desc: 'Viewport width' },
      { tw: 'w-fit', css: 'width: fit-content', desc: 'Fit content' },
      { tw: 'h-{n}', css: 'height: {n*0.25}rem', desc: 'Fixed height' },
      { tw: 'h-full', css: 'height: 100%', desc: 'Full height' },
      { tw: 'h-screen', css: 'height: 100vh', desc: 'Viewport height' },
      { tw: 'min-h-0', css: 'min-height: 0', desc: 'Allow shrinking' },
      { tw: 'max-w-{size}', css: 'max-width: {size}', desc: 'Max width (sm-7xl)' },
      { tw: 'size-{n}', css: 'width/height: {n*0.25}rem', desc: 'Square sizing' },
    ],
  },
  {
    title: 'Typography',
    items: [
      { tw: 'text-xs/sm/base/lg/xl', css: 'font-size: 0.75-1.25rem', desc: 'Font size' },
      { tw: 'text-2xl...9xl', css: 'font-size: 1.5-8rem', desc: 'Large font sizes' },
      { tw: 'font-bold', css: 'font-weight: 700', desc: 'Bold text' },
      { tw: 'font-semibold', css: 'font-weight: 600', desc: 'Semi-bold text' },
      { tw: 'font-medium', css: 'font-weight: 500', desc: 'Medium weight' },
      { tw: 'italic', css: 'font-style: italic', desc: 'Italic text' },
      { tw: 'uppercase', css: 'text-transform: uppercase', desc: 'Uppercase text' },
      { tw: 'tracking-wide', css: 'letter-spacing: 0.025em', desc: 'Wide letter spacing' },
      { tw: 'leading-tight', css: 'line-height: 1.25', desc: 'Tight line height' },
      { tw: 'text-center', css: 'text-align: center', desc: 'Center text' },
      { tw: 'truncate', css: 'overflow: hidden + ellipsis', desc: 'Truncate with ...' },
      { tw: 'whitespace-nowrap', css: 'white-space: nowrap', desc: 'No line wraps' },
    ],
  },
  {
    title: 'Colors',
    items: [
      { tw: 'text-{color}-{shade}', css: 'color: {value}', desc: 'Text color (50-950)' },
      { tw: 'bg-{color}-{shade}', css: 'background-color: {value}', desc: 'Background color' },
      { tw: 'border-{color}-{shade}', css: 'border-color: {value}', desc: 'Border color' },
      { tw: 'text-white/black', css: 'color: #fff/#000', desc: 'White/black text' },
      { tw: 'bg-transparent', css: 'background: transparent', desc: 'No background' },
      { tw: 'opacity-{n}', css: 'opacity: {n/100}', desc: 'Opacity (0-100)' },
      { tw: 'bg-{color}/{n}', css: 'background: rgba(..., n%)', desc: 'Color with opacity' },
    ],
  },
  {
    title: 'Borders',
    items: [
      { tw: 'border', css: 'border-width: 1px', desc: '1px border' },
      { tw: 'border-{n}', css: 'border-width: {n}px', desc: 'Border width (0,2,4,8)' },
      { tw: 'border-t/r/b/l', css: 'border-{side}-width: 1px', desc: 'Single side border' },
      { tw: 'rounded', css: 'border-radius: 0.25rem', desc: 'Small rounding' },
      { tw: 'rounded-lg', css: 'border-radius: 0.5rem', desc: 'Large rounding' },
      { tw: 'rounded-full', css: 'border-radius: 9999px', desc: 'Fully round / pill' },
      { tw: 'rounded-none', css: 'border-radius: 0', desc: 'No rounding' },
      { tw: 'divide-y', css: 'border between children', desc: 'Horizontal dividers' },
    ],
  },
  {
    title: 'Effects',
    items: [
      { tw: 'shadow', css: 'box-shadow: 0 1px 3px...', desc: 'Small shadow' },
      { tw: 'shadow-lg', css: 'box-shadow: 0 10px 15px...', desc: 'Large shadow' },
      { tw: 'shadow-none', css: 'box-shadow: none', desc: 'No shadow' },
      { tw: 'ring-{n}', css: 'box-shadow: 0 0 0 {n}px', desc: 'Focus ring' },
      { tw: 'blur-sm/md/lg', css: 'filter: blur(4-16px)', desc: 'Blur element' },
      { tw: 'backdrop-blur-sm', css: 'backdrop-filter: blur(4px)', desc: 'Blur behind' },
      { tw: 'transition', css: 'transition: all 150ms', desc: 'Animate changes' },
      { tw: 'duration-{n}', css: 'transition-duration: {n}ms', desc: 'Animation speed' },
      { tw: 'ease-in-out', css: 'transition-timing: ease-in-out', desc: 'Smooth easing' },
      { tw: 'animate-spin', css: 'animation: spin 1s linear infinite', desc: 'Spin animation' },
      { tw: 'animate-pulse', css: 'animation: pulse 2s ease-in-out infinite', desc: 'Pulse animation' },
    ],
  },
  {
    title: 'Interactivity',
    items: [
      { tw: 'hover:{class}', css: ':hover { ... }', desc: 'Style on hover' },
      { tw: 'focus:{class}', css: ':focus { ... }', desc: 'Style on focus' },
      { tw: 'active:{class}', css: ':active { ... }', desc: 'Style on click' },
      { tw: 'disabled:{class}', css: ':disabled { ... }', desc: 'Style when disabled' },
      { tw: 'group-hover:{class}', css: '.group:hover & { ... }', desc: 'Style on parent hover' },
      { tw: 'cursor-pointer', css: 'cursor: pointer', desc: 'Pointer cursor' },
      { tw: 'select-none', css: 'user-select: none', desc: 'Prevent text select' },
      { tw: 'pointer-events-none', css: 'pointer-events: none', desc: 'Ignore clicks' },
    ],
  },
  {
    title: 'Responsive',
    items: [
      { tw: 'sm:{class}', css: '@media (min-width: 640px)', desc: 'Small screens+' },
      { tw: 'md:{class}', css: '@media (min-width: 768px)', desc: 'Medium screens+' },
      { tw: 'lg:{class}', css: '@media (min-width: 1024px)', desc: 'Large screens+' },
      { tw: 'xl:{class}', css: '@media (min-width: 1280px)', desc: 'Extra large+' },
      { tw: '2xl:{class}', css: '@media (min-width: 1536px)', desc: '2X large+' },
      { tw: 'dark:{class}', css: '@media (prefers-color-scheme: dark)', desc: 'Dark mode' },
    ],
  },
  {
    title: 'Transforms',
    items: [
      { tw: 'scale-{n}', css: 'transform: scale({n/100})', desc: 'Scale (0-150)' },
      { tw: 'rotate-{n}', css: 'transform: rotate({n}deg)', desc: 'Rotate (0-180)' },
      { tw: 'translate-x-{n}', css: 'transform: translateX({n*0.25}rem)', desc: 'Move horizontal' },
      { tw: 'translate-y-{n}', css: 'transform: translateY({n*0.25}rem)', desc: 'Move vertical' },
      { tw: '-translate-x-1/2', css: 'transform: translateX(-50%)', desc: 'Center trick' },
    ],
  },
]

export default function TailwindCheatSheet({ open, onClose }: TailwindCheatSheetProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [open, onClose])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm" onClick={onClose}>
      <div
        ref={ref}
        onClick={e => e.stopPropagation()}
        className="bg-zinc-900 border border-zinc-700 rounded-xl shadow-2xl w-[90vw] max-w-4xl max-h-[80vh] flex flex-col overflow-hidden"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-3 border-b border-zinc-800 shrink-0">
          <div className="flex items-center gap-2">
            <span className="text-cyan-400 font-bold text-sm">Tailwind CSS</span>
            <span className="text-zinc-500 text-xs">Cheat Sheet</span>
          </div>
          <button
            onClick={onClose}
            className="text-zinc-500 hover:text-zinc-200 text-sm w-6 h-6 flex items-center justify-center rounded hover:bg-zinc-800"
          >
            ✕
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SECTIONS.map(section => (
              <div key={section.title}>
                <h3 className="text-xs font-bold text-cyan-400 uppercase tracking-wider mb-2 sticky top-0 bg-zinc-900 py-1">
                  {section.title}
                </h3>
                <table className="w-full text-[11px]">
                  <thead>
                    <tr className="text-zinc-500 text-left">
                      <th className="pb-1 pr-2 font-medium">Class</th>
                      <th className="pb-1 pr-2 font-medium">CSS</th>
                      <th className="pb-1 font-medium">Description</th>
                    </tr>
                  </thead>
                  <tbody>
                    {section.items.map(item => (
                      <tr key={item.tw} className="border-t border-zinc-800/50 hover:bg-zinc-800/30">
                        <td className="py-1 pr-2 text-sky-300 font-mono whitespace-nowrap">{item.tw}</td>
                        <td className="py-1 pr-2 text-zinc-400 font-mono whitespace-nowrap">{item.css}</td>
                        <td className="py-1 text-zinc-500">{item.desc}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="px-5 py-2 border-t border-zinc-800 text-[10px] text-zinc-600 shrink-0">
          Sizes: 0=0, 1=0.25rem, 2=0.5rem, 3=0.75rem, 4=1rem, 5=1.25rem, 6=1.5rem, 8=2rem, 10=2.5rem, 12=3rem, 16=4rem, 20=5rem, 24=6rem, 32=8rem, 40=10rem, 48=12rem, 64=16rem
        </div>
      </div>
    </div>
  )
}
