import { useRef, useCallback, useEffect } from 'react'
import { useFileSystem } from '../contexts/FileSystemContext'

interface PreviewPanelProps {
  onConsoleMessage?: (entry: { level: string; args: string[] }) => void
  onStatusChange?: (ok: boolean, message: string) => void
}

export default function PreviewPanel({ onConsoleMessage, onStatusChange }: PreviewPanelProps) {
  const { files } = useFileSystem()
  const iframeRef = useRef<HTMLIFrameElement>(null)
  const debounceRef = useRef<ReturnType<typeof setTimeout>>(null)

  const sendFiles = useCallback(() => {
    iframeRef.current?.contentWindow?.postMessage({ type: 'update', files }, '*')
  }, [files])

  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current)
    debounceRef.current = setTimeout(sendFiles, 400)
    return () => { if (debounceRef.current) clearTimeout(debounceRef.current) }
  }, [sendFiles])

  useEffect(() => {
    const handler = (e: MessageEvent) => {
      if (e.data?.type === 'preview-ready') {
        sendFiles()
      } else if (e.data?.type === 'preview-error') {
        onStatusChange?.(false, e.data.message)
      } else if (e.data?.type === 'preview-ok') {
        onStatusChange?.(true, 'No errors')
      } else if (e.data?.type === 'console') {
        onConsoleMessage?.(e.data)
      }
    }
    window.addEventListener('message', handler)
    return () => window.removeEventListener('message', handler)
  }, [sendFiles, onConsoleMessage, onStatusChange])

  return (
    <div className="flex flex-col h-full w-full">
      <div className="px-3 py-1.5 bg-zinc-900/50 border-b border-zinc-800 text-xs text-zinc-400">
        Preview
      </div>
      <div className="flex-1 bg-white">
        <iframe
          ref={iframeRef}
          src="/preview.html"
          className="w-full h-full border-0"
          sandbox="allow-scripts allow-same-origin"
          title="Preview"
        />
      </div>
    </div>
  )
}
