import { useState } from 'react';
import { Calendar, Tag, ChevronDown, ChevronUp, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface ChangelogItem {
  version: string;
  date: string;
  isLatest?: boolean;
  summary: string;
  changes: string[];
  sizes: { macos: string; windows: string; linux: string };
}

export default function Changelog() {
  const changelogs: ChangelogItem[] = [
    {
      version: 'v4.0',
      date: 'June 01, 2026',
      isLatest: true,
      summary: 'Major release introducing AI-powered PC diagnostics, automated system analysis, and a standalone Windows installer with zero external runtime dependencies.',
      changes: [
        'AI-powered PC diagnostics: Core engine updated with advanced LLM integrations for repairing system & code issues.',
        'Automated system analysis: Scans local projects and diagnostic logs to dynamically troubleshoot exceptions.',
        'Zero runtime dependencies: Bundled and compiled directly as a native installer without requiring Python or Node.js.',
        'Easy Windows installation: Streamlined system wizard for automatic environment PATH indexing.'
      ],
      sizes: { macos: '14.2 MB', windows: '49.9 MB', linux: '18.9 MB' }
    },
    {
      version: 'v1.4.1',
      date: 'May 12, 2026',
      summary: 'Fixed critical PowerShell profile path scoping errors and improved fallback logging parameters.',
      changes: [
        'Resolved PowerShell path export scoping: Ensures $PATH updates persist immediately across active terminal subprocess sessions.',
        'Added secure warning bounds for deep recursive symbol indexing.',
        'Optimized memory usage profiles: Prevents memory leaks on projects containing >50,000 files.'
      ],
      sizes: { macos: '14.1 MB', windows: '16.2 MB', linux: '18.8 MB' }
    },
    {
      version: 'v1.4.0',
      date: 'April 20, 2026',
      summary: 'Major release introducing customizable `fixbot.json` configurations and atomic rollback features.',
      changes: [
        'Introduced project configuration profiles: Customize warning filters, ignores, and custom rules via project-scoped .fixbot.json.',
        'Created atomic branch rollbacks: Automatically checkpoints changes via safe temporary git stashes.',
        'Refined terminal UI animations: Added clear inline loader status bars.'
      ],
      sizes: { macos: '13.8 MB', windows: '15.9 MB', linux: '18.5 MB' }
    }
  ];

  const [openVersion, setOpenVersion] = useState<string | null>('v4.0');

  const toggleVersion = (version: string) => {
    setOpenVersion(openVersion === version ? null : version);
  };

  return (
    <div className="w-full max-w-4xl mx-auto px-4 mt-16 mb-16">
      <div className="text-center max-w-2xl mx-auto mb-10">
        <h2 className="text-2xl font-semibold tracking-tight text-[#3B3A36]">
          Version History & Changelog
        </h2>
        <p className="mt-2 text-sm text-[#7A7771] font-medium">
          Track our latest release optimizations, AST healing enhancements, and binary size refinements.
        </p>
      </div>

      <div className="border border-[#C6C2BB] rounded-xl bg-[#FFFFFF] shadow-soft overflow-hidden divide-y divide-[#E6E2DA]">
        {changelogs.map((item) => {
          const isOpen = openVersion === item.version;
          return (
            <div key={item.version} className="smooth-transition hover:bg-[#F8F5EE]/20">
              {/* Accordion Trigger Header */}
              <button
                onClick={() => toggleVersion(item.version)}
                className="w-full px-6 py-4 flex items-center justify-between text-left cursor-pointer focus:outline-none"
              >
                <div className="flex flex-wrap items-center gap-3">
                  <div className="flex items-center gap-1.5 font-mono text-sm font-bold text-[#3B3A36]">
                    <Tag size={13} className="text-[#5E8BFF]" />
                    {item.version}
                  </div>
                  {item.isLatest && (
                    <span className="text-[10px] uppercase font-mono tracking-wider font-bold bg-[#6FBF73]/10 text-[#6FBF73] border border-[#6FBF73]/20 px-2 py-0.5 rounded-full">
                      Latest Release
                    </span>
                  )}
                  <div className="flex items-center gap-1 text-xs text-[#7A7771] font-medium font-mono">
                    <Calendar size={12} className="text-[#A29D94]" />
                    {item.date}
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-xs font-mono text-[#A29D94] hidden sm:inline">
                    Win: {item.sizes.windows} | Mac: {item.sizes.macos}
                  </span>
                  {isOpen ? <ChevronUp size={16} className="text-[#7A7771]" /> : <ChevronDown size={16} className="text-[#7A7771]" />}
                </div>
              </button>

              {/* Accordion Content Panel */}
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25, ease: 'easeInOut' }}
                    className="overflow-hidden bg-[#F8F5EE]/30"
                  >
                    <div className="px-6 pb-6 pt-2 border-t border-[#E6E2DA]/80">
                      <p className="text-sm text-[#3B3A36] font-medium leading-relaxed mb-4">
                        {item.summary}
                      </p>
                      
                      <div className="space-y-2">
                        <span className="text-xs uppercase font-mono text-[#7A7771] tracking-wider font-semibold block mb-2">Detailed Changes:</span>
                        {item.changes.map((change, i) => (
                          <div key={i} className="flex items-start gap-2.5 text-xs text-[#7A7771] leading-relaxed font-medium">
                            <CheckCircle2 size={13} className="text-[#6FBF73] flex-shrink-0 mt-0.5" />
                            <span>{change}</span>
                          </div>
                        ))}
                      </div>

                      {/* Sizes grid on mobile */}
                      <div className="mt-5 pt-4 border-t border-[#E6E2DA] flex flex-wrap gap-4 text-xs font-mono text-[#A29D94] sm:hidden">
                        <span>macOS: {item.sizes.macos}</span>
                        <span>Windows: {item.sizes.windows}</span>
                        <span>Linux: {item.sizes.linux}</span>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}
