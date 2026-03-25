import { useState, useRef, useCallback, useEffect } from 'react'
import Editor, { type Monaco } from '@monaco-editor/react'
import { DEFAULT_CODE } from './defaultCode'

function App() {
  const [code, setCode] = useState(DEFAULT_CODE)
  const [status, setStatus] = useState({ ok: true, message: 'Ready' })
  const iframeRef = useRef<HTMLIFrameElement>(null)
  const debounceRef = useRef<ReturnType<typeof setTimeout>>(null)

  const updatePreview = useCallback((source: string) => {
    iframeRef.current?.contentWindow?.postMessage({ type: 'update', code: source }, '*')
  }, [])

  useEffect(() => {
    const handler = (e: MessageEvent) => {
      if (e.data?.type === 'preview-ready') {
        updatePreview(code)
      } else if (e.data?.type === 'preview-error') {
        setStatus({ ok: false, message: e.data.message })
      } else if (e.data?.type === 'preview-ok') {
        setStatus({ ok: true, message: 'No errors' })
      }
    }
    window.addEventListener('message', handler)
    return () => window.removeEventListener('message', handler)
  }, [])

  const handleEditorChange = (value: string | undefined) => {
    const v = value ?? ''
    setCode(v)
    if (debounceRef.current) clearTimeout(debounceRef.current)
    debounceRef.current = setTimeout(() => updatePreview(v), 400)
  }

  const configureMonaco = (monaco: Monaco) => {
    monaco.languages.typescript.typescriptDefaults.setCompilerOptions({
      jsx: monaco.languages.typescript.JsxEmit.ReactJSX,
      esModuleInterop: true,
      allowSyntheticDefaultImports: true,
      target: monaco.languages.typescript.ScriptTarget.ESNext,
      moduleResolution: monaco.languages.typescript.ModuleResolutionKind.NodeJs,
      allowJs: true,
    })
    monaco.languages.typescript.typescriptDefaults.setDiagnosticsOptions({
      noSemanticValidation: true,
      noSyntaxValidation: false,
    })
  }

  return (
    <div className="h-screen w-screen flex flex-col bg-zinc-950 text-white overflow-hidden">
      <header className="flex items-center justify-between px-4 py-2 bg-zinc-900 border-b border-zinc-800 shrink-0">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500" />
          <div className="w-3 h-3 rounded-full bg-yellow-500" />
          <div className="w-3 h-3 rounded-full bg-green-500" />
          <span className="ml-3 text-sm font-semibold text-zinc-300 tracking-wide">
            Tom UI Playground
          </span>
        </div>
        <span className="text-xs text-zinc-500">React + TypeScript + Tailwind</span>
      </header>

      <div className="flex flex-1 min-h-0">
        {/* Editor */}
        <div className="flex flex-col w-1/2 border-r border-zinc-800">
          <div className="px-3 py-1.5 bg-zinc-900/50 border-b border-zinc-800 text-xs text-zinc-400">
            Editor — TSX
          </div>
          <div className="flex-1 min-h-0">
            <Editor
              defaultLanguage="typescript"
              defaultPath="file:///App.tsx"
              defaultValue={code}
              theme="vs-dark"
              onChange={handleEditorChange}
              beforeMount={configureMonaco}
              options={{
                fontSize: 14,
                fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
                minimap: { enabled: false },
                padding: { top: 12 },
                scrollBeyondLastLine: false,
                wordWrap: 'on',
                tabSize: 2,
                automaticLayout: true,
                smoothScrolling: true,
                cursorBlinking: 'smooth',
                cursorSmoothCaretAnimation: 'on',
              }}
            />
          </div>
        </div>

        {/* Preview */}
        <div className="flex flex-col w-1/2">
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
          <StatusBar status={status} />
        </div>
      </div>
    </div>
  )
}

function StatusBar({ status }: { status: { ok: boolean; message: string } }) {
  return (
    <div
      className={`px-3 py-2 text-xs font-mono border-t ${
        status.ok
          ? 'bg-zinc-900/80 border-zinc-800 text-emerald-400'
          : 'bg-red-950/60 border-red-900/50 text-red-400'
      }`}
    >
      <div className="flex items-center gap-2">
        <span
          className={`inline-block w-2 h-2 rounded-full ${
            status.ok ? 'bg-emerald-500' : 'bg-red-500 animate-pulse'
          }`}
        />
        <span>{status.ok ? '✓' : '✗'} {status.message}</span>
      </div>
      {!status.ok && (
        <pre className="mt-1 text-[11px] leading-tight text-red-300/80 whitespace-pre-wrap max-h-24 overflow-auto">
          {status.message}
        </pre>
      )}
    </div>
  )
}

export default App
