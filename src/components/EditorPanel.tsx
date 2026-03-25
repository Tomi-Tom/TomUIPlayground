import { useCallback } from 'react'
import Editor, { type Monaco } from '@monaco-editor/react'
import { useFileSystem } from '../contexts/FileSystemContext'
import EditorTabs from './EditorTabs'

export default function EditorPanel() {
  const { files, activeFile, dispatch } = useFileSystem()
  const content = files[activeFile] ?? ''
  const language = activeFile.endsWith('.css') ? 'css' : 'typescript'

  const handleChange = useCallback((value: string | undefined) => {
    dispatch({ type: 'UPDATE_FILE', name: activeFile, content: value ?? '' })
  }, [activeFile, dispatch])

  const configureMonaco = useCallback((monaco: Monaco) => {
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
  }, [])

  return (
    <div className="flex flex-col h-full w-full">
      <EditorTabs />
      <div className="flex-1 min-h-0">
        <Editor
          key={activeFile}
          defaultLanguage={language}
          defaultPath={`file:///${activeFile}`}
          value={content}
          theme="vs-dark"
          onChange={handleChange}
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
  )
}
