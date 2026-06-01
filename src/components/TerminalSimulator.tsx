import { useState, useEffect } from 'react';
import { RotateCcw, Terminal } from 'lucide-react';

interface TerminalLine {
  text: string;
  type: 'input' | 'output' | 'success' | 'warning' | 'info' | 'progress';
  delay?: number;
}

export default function TerminalSimulator() {
  const simulationScript: TerminalLine[] = [
    { text: 'fix analyze', type: 'input' },
    { text: '🔍 Initializing Fixbot Engine v4.0...', type: 'info' },
    { text: '📁 Indexing workspace: 18 source files detected...', type: 'output' },
    { text: '⚙️  Parsing AST trees & validating configurations...', type: 'output' },
    { text: '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ 100% (18/18 files)', type: 'progress' },
    { text: '⚠️  3 Issues found in your codebase:', type: 'warning' },
    { text: '  • src/App.tsx:L42 - Unused state hook variable \'isLoading\'', type: 'warning' },
    { text: '  • src/utils/api.ts:L112 - Promise is missing error handler (.catch)', type: 'warning' },
    { text: '  • src/components/Card.tsx:L8 - Missing prop validation typescript type', type: 'warning' },
    { text: '', type: 'output' },
    { text: 'fix heal --all', type: 'input' },
    { text: '🚀 Preparing automated healing sequences...', type: 'info' },
    { text: '🔧 [1/3] Pruning unused state variable from src/App.tsx...', type: 'output' },
    { text: '🔧 [2/3] Adding safe error bounds and retry catcher to src/utils/api.ts...', type: 'output' },
    { text: '🔧 [3/3] Generating interface types for src/components/Card.tsx...', type: 'output' },
    { text: '⚙️  Re-running type-checks and linter validations...', type: 'info' },
    { text: '✅ SUCCESS: All 3 issues successfully healed! (Took 0.34s)', type: 'success' },
    { text: '✨ Codebase is now compiler-safe and fully optimized.', type: 'success' },
  ];

  const [visibleLines, setVisibleLines] = useState<TerminalLine[]>([]);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);

  useEffect(() => {
    if (!isPlaying) return;

    if (currentIndex < simulationScript.length) {
      const line = simulationScript[currentIndex];
      // Faster delays for outputs, slower delays for user commands
      const delay = line.type === 'input' ? 1200 : line.type === 'progress' ? 1000 : 350;

      const timer = setTimeout(() => {
        setVisibleLines((prev) => [...prev, line]);
        setCurrentIndex((prev) => prev + 1);
      }, delay);

      return () => clearTimeout(timer);
    } else {
      // Loop with delay at the end
      const timer = setTimeout(() => {
        handleReset();
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [currentIndex, isPlaying]);

  const handleReset = () => {
    setVisibleLines([]);
    setCurrentIndex(0);
    setIsPlaying(true);
  };

  return (
    <div className="w-full max-w-3xl mx-auto rounded-xl border border-[#C6C2BB] bg-[#3B3A36] text-[#F8F5EE] shadow-long overflow-hidden select-none">
      {/* Top Bar */}
      <div className="flex items-center justify-between px-4 py-3 bg-[#2D2C29] border-b border-[#3B3A36]">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <span className="w-3 h-3 rounded-full bg-[#F4A259] opacity-75"></span>
            <span className="w-3 h-3 rounded-full bg-[#A29D94] opacity-50"></span>
            <span className="w-3 h-3 rounded-full bg-[#6FBF73] opacity-75"></span>
          </div>
          <span className="flex items-center gap-1.5 text-xs text-[#A29D94] font-mono ml-3">
            <Terminal size={12} />
            bash — fixbot@dev-machine
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="p-1 rounded text-[#A29D94] hover:text-[#F8F5EE] hover:bg-[#3B3A36] smooth-transition cursor-pointer"
            title={isPlaying ? 'Pause' : 'Play'}
          >
            {isPlaying ? (
              <span className="text-[10px] uppercase font-mono tracking-wider font-semibold">Running</span>
            ) : (
              <span className="text-[10px] uppercase font-mono tracking-wider font-semibold">Paused</span>
            )}
          </button>
          <button
            onClick={handleReset}
            className="p-1 rounded text-[#A29D94] hover:text-[#F8F5EE] hover:bg-[#3B3A36] smooth-transition cursor-pointer"
            title="Restart simulation"
          >
            <RotateCcw size={12} />
          </button>
        </div>
      </div>

      {/* Terminal Screen */}
      <div className="p-5 font-mono text-[13px] leading-relaxed h-[360px] overflow-y-auto bg-[#252422]">
        <div className="space-y-1.5">
          {visibleLines.map((line, i) => (
            <div key={i} className="flex items-start gap-2">
              {line.type === 'input' ? (
                <>
                  <span className="text-[#5E8BFF] font-semibold select-none">$</span>
                  <span className="text-[#F8F5EE] font-medium">{line.text}</span>
                </>
              ) : line.type === 'warning' ? (
                <span className="text-[#F4A259]">{line.text}</span>
              ) : line.type === 'success' ? (
                <span className="text-[#6FBF73]">{line.text}</span>
              ) : line.type === 'info' ? (
                <span className="text-[#5E8BFF]">{line.text}</span>
              ) : line.type === 'progress' ? (
                <span className="text-[#A29D94] w-full break-all">{line.text}</span>
              ) : (
                <span className="text-[#A29D94]">{line.text}</span>
              )}
            </div>
          ))}
          {isPlaying && (
            <div className="inline-flex items-center gap-1">
              <span className="text-[#5E8BFF] font-semibold select-none">$</span>
              <span className="w-2 h-4 bg-[#F8F5EE] terminal-cursor"></span>
            </div>
          )}
        </div>
      </div>

      {/* Terminal Footer with Quick Specs */}
      <div className="flex items-center justify-between px-4 py-2 bg-[#2D2C29] border-t border-[#3B3A36] text-[11px] text-[#A29D94] font-mono">
        <div className="flex items-center gap-3">
          <span>Env: Production Node19</span>
          <span>Status: Clean</span>
        </div>
        <span>100% Safe Local Rewrite</span>
      </div>
    </div>
  );
}
