import Editor from "@monaco-editor/react";

const CodeEditor = ({ value, onChange, language = "javascript" }) => {
  return (
    <div className="h-full bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 relative overflow-hidden">
      {/* Editor Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.15) 1px, transparent 0)`,
          backgroundSize: '20px 20px'
        }}></div>
      </div>
      
      {/* Editor */}
      <div className="relative z-10 h-full">
        <Editor
          height="100%"
          defaultLanguage={language}
          language={language}
          value={value}
          onChange={(value) => onChange(value || "")}
          theme="vs-dark"
          options={{
            fontSize: 14,
            fontFamily: "'JetBrains Mono', 'Fira Code', 'Cascadia Code', monospace",
            minimap: { enabled: false },
            scrollBeyondLastLine: false,
            automaticLayout: true,
            tabSize: 2,
            wordWrap: "on",
            lineNumbers: "on",
            renderWhitespace: "selection",
            padding: { top: 20, bottom: 20 },
            cursorBlinking: "smooth",
            cursorSmoothCaretAnimation: true,
            smoothScrolling: true,
            contextmenu: true,
            mouseWheelZoom: true,
            bracketPairColorization: { enabled: true },
            guides: {
              bracketPairs: true,
              indentation: true
            },
            suggest: {
              showKeywords: true,
              showSnippets: true,
              showFunctions: true,
              showConstructors: true,
              showFields: true,
              showVariables: true,
              showClasses: true,
              showStructs: true,
              showInterfaces: true,
              showModules: true,
              showProperties: true,
              showEvents: true,
              showOperators: true,
              showUnits: true,
              showValues: true,
              showConstants: true,
              showEnums: true,
              showEnumMembers: true,
              showColors: true,
              showFiles: true,
              showReferences: true,
              showFolders: true,
              showTypeParameters: true,
              showIssues: true,
              showUsers: true,
              showWords: true
            },
            quickSuggestions: {
              other: true,
              comments: true,
              strings: true
            },
            parameterHints: {
              enabled: true
            },
            hover: {
              enabled: true,
              delay: 300
            },
            lightbulb: {
              enabled: true
            },
            codeLens: true,
            folding: true,
            foldingStrategy: "indentation",
            showFoldingControls: "always",
            unfoldOnClickAfterEnd: false,
            links: true,
            colorDecorators: true,
            renderControlCharacters: false,
            renderWhitespace: "selection",
            renderLineHighlight: "all",
            rulers: [80, 120],
            scrollbar: {
              vertical: "auto",
              horizontal: "auto",
              verticalScrollbarSize: 12,
              horizontalScrollbarSize: 12,
              useShadows: false,
              verticalHasArrows: false,
              horizontalHasArrows: false,
              handleMouseWheel: true
            }
          }}
        />
      </div>
      
      {/* Editor Border Glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 rounded-lg border border-blue-500/20 shadow-lg shadow-blue-500/10"></div>
      </div>
    </div>
  );
};

export default CodeEditor;
