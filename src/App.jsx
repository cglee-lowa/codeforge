import React, { useState, useRef } from 'react';
import CodeEditor from './Editor';
import Console from './Console';
import { compiler } from './compiler';
import { Play, RotateCcw, Box, Terminal as TerminalIcon, Cpu, Zap } from 'lucide-react';

const DEFAULT_CODE = `#include <stdio.h>

int main() {
    printf("Hello, WebAssembly!\\n");
    for (int i = 0; i < 5; i++) {
        printf("Iteration %d\\n", i);
    }
    return 0;
}
`;

function App() {
  const [code, setCode] = useState(DEFAULT_CODE);
  const [isCompiling, setIsCompiling] = useState(false);
  const terminalRef = useRef(null);

  const handleTerminalReady = (term) => {
    terminalRef.current = term;
    term.writeln('\x1b[32m[System] Terminal Ready.\x1b[0m');
    term.writeln('\x1b[33m[System] Type your C code and click "Run" to execute.\x1b[0m\\n');
  };

  const handleRun = async () => {
    if (!terminalRef.current) return;

    setIsCompiling(true);
    const term = terminalRef.current;

    term.writeln('\x1b[1;34m>>> RUNNING C PROGRAM\x1b[0m');

    try {
      const result = await compiler.compile(code, (msg) => term.writeln(msg));

      if (result.success) {
        await compiler.run(result.executable, (msg) => term.writeln(msg));
      }
    } catch (err) {
      term.writeln(`\x1b[31m[Error] ${err.message}\x1b[0m`);
    } finally {
      setIsCompiling(false);
    }
  };

  const [resetKey, setResetKey] = useState(0);

  const handleReset = () => {
    setCode(DEFAULT_CODE);
    setResetKey(prev => prev + 1);
    if (terminalRef.current) {
      terminalRef.current.clear();
      terminalRef.current.writeln('\x1b[32m[System] Code and Terminal reset.\x1b[0m\n');
    }
  };

  return (
    <div className="flex flex-col h-screen w-full bg-[#0f0f0f] text-white">
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-3 border-b border-[#333] bg-[#0a0a0a]">
        <div className="flex items-center gap-2">
          <div className="bg-blue-600 p-1.5 rounded-lg">
            <Box size={20} className="text-white" />
          </div>
          <h1 className="text-xl font-bold tracking-tight">C <span className="text-blue-500">WASM</span> Playground</h1>
        </div>

        <div className="flex items-center gap-6 text-xs text-gray-500 mr-4">
          <div className="flex items-center gap-1">
            <Cpu size={14} className="text-blue-500" />
            <span>WASM Runtime: Enabled</span>
          </div>
          <div className="flex items-center gap-1">
            <Zap size={14} className="text-yellow-500" />
            <span>Mode: JIT Emulation</span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleReset}
            className="flex items-center gap-2 px-3 py-1.5 rounded-md hover:bg-[#222] transition-colors text-gray-400 hover:text-white"
          >
            <RotateCcw size={16} />
            <span>Reset</span>
          </button>

          <button
            onClick={handleRun}
            disabled={isCompiling}
            className={`flex items-center gap-2 px-5 py-1.5 rounded-md font-medium transition-all ${isCompiling
              ? 'bg-blue-600/50 cursor-not-allowed opacity-70'
              : 'bg-blue-600 hover:bg-blue-500 shadow-lg shadow-blue-600/20 active:scale-95'
              }`}
          >
            <Play size={16} fill="currentColor" />
            <span>{isCompiling ? 'Running...' : 'Run'}</span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Editor Area */}
        <div className="flex-[2] min-h-0">
          <CodeEditor key={resetKey} code={code} onChange={setCode} />
        </div>

        {/* Console Area */}
        <div className="flex-1 flex flex-col min-h-0 bg-[#1e1e1e]">
          <div className="flex items-center gap-2 px-4 py-1.5 border-b border-[#333] bg-[#252526] text-xs font-medium text-gray-400 uppercase tracking-wider">
            <TerminalIcon size={12} />
            Output
          </div>
          <Console onTerminalReady={handleTerminalReady} />
        </div>
      </main>

      {/* Footer */}
      <footer className="px-4 py-1.5 border-t border-[#333] bg-[#0a0a0a] text-[10px] text-gray-500 flex justify-between items-center">
        <div>Ready to compile</div>
        <div className="flex gap-4">
          <span>Language: C11</span>
          <span>Target: WebAssembly</span>
          <span>Powered by TCC WASM</span>
        </div>
      </footer>
    </div>
  );
}

export default App;
