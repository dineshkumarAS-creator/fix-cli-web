import { useState } from 'react';
import { Sparkles, Check, X, HelpCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Component Imports
import CopyCommand from './components/CopyCommand';
import DownloadCard from './components/DownloadCard';
import TerminalSimulator from './components/TerminalSimulator';
import InteractivePlayground from './components/InteractivePlayground';
import FeatureGrid from './components/FeatureGrid';
import Changelog from './components/Changelog';
import InstallationGuide from './components/InstallationGuide';

export default function App() {
  // States for download modal
  const [downloadModal, setDownloadModal] = useState<{
    isOpen: boolean;
    filename: string;
    platform: string;
    arch: string;
  }>({
    isOpen: false,
    filename: '',
    platform: '',
    arch: ''
  });

  const [activeFAQ, setActiveFAQ] = useState<number | null>(null);

  const handleDownloadTrigger = (filename: string, platform: string, arch: string) => {
    setDownloadModal({
      isOpen: true,
      filename,
      platform,
      arch
    });
    
    // Trigger real browser download/redirect
    let downloadUrl = '';
    if (platform === 'Windows' && filename === 'FixbotAI_x86_Setup.exe') {
      downloadUrl = 'https://github.com/dineshkumarAS-creator/fixbot-ai/releases/download/v4.0/FixbotAI_x86_Setup.exe';
    } else if (filename.includes('source') || filename.includes('zip')) {
      downloadUrl = 'https://github.com/dineshkumarAS-creator/fixbot-ai/archive/refs/tags/v4.0.zip';
    } else {
      downloadUrl = 'https://github.com/dineshkumarAS-creator/fixbot-ai/releases/tag/v4.0';
    }

    if (downloadUrl) {
      const link = document.createElement('a');
      link.href = downloadUrl;
      if (downloadUrl.endsWith('.exe') || downloadUrl.endsWith('.zip')) {
        link.setAttribute('download', filename);
      } else {
        link.setAttribute('target', '_blank');
        link.setAttribute('rel', 'noopener noreferrer');
      }
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  const faqs = [
    {
      q: 'How does the code-healing engine work?',
      a: 'Fix Bot compiles your files locally into abstract syntax nodes, parses your active compiler/linter error logs, and runs static graph analyzers to resolve structural warnings, formatting mistakes, and missing declarations without changing your core application logic.'
    },
    {
      q: 'Is my proprietary code sent to any servers?',
      a: 'No. Fix Bot operates with zero telemetry. The binary compiles entirely locally on your processor, runs without any network adapter hooks, and keeps all code completely confidential.'
    },
    {
      q: 'Can I plug Fix Bot into my CI/CD pipelines?',
      a: 'Absolutely! Fix Bot has a rigid headless mode. Simply run `fix analyze --ci` or `fix heal --assert-clean` inside your GitHub Actions or GitLab runners to block builds containing compiler warnings.'
    }
  ];

  return (
    <div className="min-h-screen bg-[#F8F5EE] text-[#3B3A36] flex flex-col font-sans selection:bg-[#5E8BFF]/20">
      
      {/* Sticky Header Navbar */}
      <header className="sticky top-0 z-40 bg-[#F8F5EE]/80 backdrop-blur-md border-b border-[#C6C2BB] smooth-transition">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#3B3A36] flex items-center justify-center text-[#F8F5EE] border border-[#C6C2BB]">
              <Sparkles size={16} className="text-[#5E8BFF]" />
            </div>
            <span className="font-bold text-lg tracking-tight select-none">Fix Bot</span>
            <span className="text-[10px] uppercase font-mono tracking-wider font-semibold border border-[#C6C2BB] bg-[#F3EFE6] px-1.5 py-0.5 rounded text-[#7A7771]">
              CLI
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-6 text-sm font-semibold text-[#7A7771]">
            <a href="#playground" className="hover:text-[#3B3A36] smooth-transition">Interactive Diff</a>
            <a href="#features" className="hover:text-[#3B3A36] smooth-transition">Core Engine</a>
            <a href="#download" className="hover:text-[#3B3A36] smooth-transition">Downloads</a>
            <a href="#changelog" className="hover:text-[#3B3A36] smooth-transition">Changelog</a>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="https://github.com/dineshkumarAS-creator/fixbot-ai"
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-lg border border-[#C6C2BB] bg-[#FFFFFF] text-[#7A7771] hover:text-[#3B3A36] hover:bg-[#F3EFE6] smooth-transition"
            >
              <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                <path d="M9 18c-4.51 2-5-2-7-2" />
              </svg>
            </a>
            <a
              href="#download"
              className="bg-[#3B3A36] hover:bg-[#5E8BFF] text-[#F8F5EE] border border-[#3B3A36] hover:border-[#5E8BFF] px-4 py-2 rounded-lg text-sm font-semibold shadow-soft hover:shadow-long smooth-transition text-center"
            >
              Get CLI
            </a>
          </div>
        </div>
      </header>

      {/* Main Body content */}
      <main className="flex-grow">
        
        {/* HERO SECTION */}
        <section className="max-w-6xl mx-auto px-4 pt-16 pb-12 text-center">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-[#3B3A36] max-w-3xl mx-auto leading-[1.1]">
              Fix Bot CLI
            </h1>
            <p className="mt-6 text-lg sm:text-xl text-[#7A7771] max-w-2xl mx-auto leading-relaxed font-medium">
              Work with Fix Bot directly in your codebase. Build, debug, and heal from your terminal. Describe what you need, and Fix Bot handles the rest.
            </p>
          </motion.div>

          {/* Copy-paste shell selectors */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="mt-10"
          >
            <CopyCommand />
          </motion.div>
        </section>

        {/* TERMINAL SIMULATION SECTION */}
        <section className="max-w-6xl mx-auto px-4 py-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            <TerminalSimulator />
          </motion.div>
        </section>

        {/* INTERACTIVE DIFF PLAYGROUND */}
        <section id="playground" className="border-t border-[#C6C2BB] bg-[#F3EFE6]/40 py-20">
          <div className="max-w-6xl mx-auto px-4 text-center mb-6">
            <h2 className="text-3xl font-semibold tracking-tight text-[#3B3A36]">
              Experience the Fixbot Interface
            </h2>
            <p className="mt-3 text-base text-[#7A7771] max-w-xl mx-auto font-medium">
              Explore the interactive terminal stages of your AI-powered autonomous system support engineer.
            </p>
          </div>
          <InteractivePlayground />
        </section>

        {/* CORE FEATURES BENTO GRID */}
        <section id="features">
          <FeatureGrid />
        </section>

        {/* DOWNLOAD PLATFORM MATRIX */}
        <section id="download" className="border-t border-[#C6C2BB] bg-[#F3EFE6]/40 py-20">
          <div className="max-w-6xl mx-auto px-4 text-center mb-4">
            <h2 className="text-3xl font-semibold tracking-tight text-[#3B3A36]">
              Install Standalone Binaries
            </h2>
            <p className="mt-3 text-base text-[#7A7771] max-w-xl mx-auto font-medium">
              We compile pre-packaged static binaries for every primary architecture, with zero system dependency requirements.
            </p>
          </div>
          <DownloadCard onDownloadStart={handleDownloadTrigger} />
          
          {/* Windows 5-Step Guide */}
          <InstallationGuide />
        </section>

        {/* CHANGELOG ACCORDION */}
        <section id="changelog">
          <Changelog />
        </section>

        {/* FAQ & HELP CENTER */}
        <section className="border-t border-[#C6C2BB] bg-[#F3EFE6]/20 py-20">
          <div className="max-w-4xl mx-auto px-4">
            <h2 className="text-2xl font-bold tracking-tight text-center text-[#3B3A36] mb-12">
              Frequently Asked Questions
            </h2>

            <div className="space-y-4">
              {faqs.map((faq, idx) => (
                <div
                  key={idx}
                  className="bg-[#FFFFFF] border border-[#C6C2BB] rounded-xl overflow-hidden shadow-soft smooth-transition hover:border-[#7A7771]"
                >
                  <button
                    onClick={() => setActiveFAQ(activeFAQ === idx ? null : idx)}
                    className="w-full text-left px-6 py-5 flex items-center justify-between font-semibold text-sm cursor-pointer select-none"
                  >
                    <span>{faq.q}</span>
                    <HelpCircle size={16} className="text-[#A29D94]" />
                  </button>
                  
                  <AnimatePresence initial={false}>
                    {activeFAQ === idx && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <p className="px-6 pb-5 text-sm text-[#7A7771] font-medium leading-relaxed border-t border-[#E6E2DA] pt-4 bg-[#F8F5EE]/20">
                          {faq.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="border-t border-[#C6C2BB] bg-[#F3EFE6] py-12">
        <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-[#3B3A36] flex items-center justify-center text-[#F8F5EE]">
              <Sparkles size={12} className="text-[#5E8BFF]" />
            </div>
            <span className="font-bold text-sm tracking-tight text-[#3B3A36]">Fix Bot</span>
          </div>

          <div className="flex items-center gap-6 text-xs font-semibold text-[#7A7771]">
            <a href="#playground" className="hover:text-[#3B3A36] smooth-transition">Playground</a>
            <a href="#features" className="hover:text-[#3B3A36] smooth-transition">Features</a>
            <a href="#download" className="hover:text-[#3B3A36] smooth-transition">Download</a>
            <a href="#changelog" className="hover:text-[#3B3A36] smooth-transition">Changelog</a>
          </div>

          <span className="text-xs text-[#A29D94] font-medium font-mono">
            &copy; {new Date().getFullYear()} Fix Bot AI. Built with Claude/Linear Aesthetics.
          </span>
        </div>
      </footer>

      {/* DOWNLOAD MODAL OVERLAY INSTRUCTIONS */}
      <AnimatePresence>
        {downloadModal.isOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Background Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setDownloadModal(prev => ({ ...prev, isOpen: false }))}
              className="absolute inset-0 bg-[#3B3A36]/40 backdrop-blur-sm"
            />

            {/* Modal Dialog */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative w-full max-w-xl bg-[#FFFFFF] rounded-xl border border-[#C6C2BB] shadow-long overflow-hidden z-10"
            >
              {/* Modal Header */}
              <div className="px-6 py-4 bg-[#F3EFE6] border-b border-[#C6C2BB] flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="p-1 rounded bg-[#6FBF73]/15 text-[#6FBF73] border border-[#6FBF73]/20">
                    <Check size={14} />
                  </div>
                  <h3 className="font-semibold text-[#3B3A36] text-sm">Download Started</h3>
                </div>
                <button
                  onClick={() => setDownloadModal(prev => ({ ...prev, isOpen: false }))}
                  className="p-1 text-[#7A7771] hover:text-[#3B3A36] smooth-transition cursor-pointer"
                >
                  <X size={16} />
                </button>
              </div>

              {/* Modal Body */}
              <div className="p-6">
                <p className="text-sm font-medium text-[#3B3A36] leading-relaxed mb-4">
                  Successfully requested download of <strong className="font-bold font-mono text-xs">{downloadModal.filename}</strong> ({downloadModal.platform} - {downloadModal.arch}).
                </p>

                {/* SHA verify block */}
                <div className="p-3 bg-[#F8F5EE] border border-[#E6E2DA] rounded-lg mb-6 flex items-center justify-between text-xs font-mono text-[#7A7771]">
                  <span>SHA-256 Checksum:</span>
                  <span className="font-semibold text-[#3B3A36] select-all">e3b0c44298fc1c149afbf4c8996fb...</span>
                </div>

                <div className="h-[1px] bg-[#E6E2DA] w-full mb-5" />

                {/* PATH instructions */}
                <h4 className="text-xs uppercase font-mono tracking-wider font-bold text-[#3B3A36] mb-3">
                  Running Fixbot CLI:
                </h4>

                <div className="space-y-4">
                  <div>
                    <span className="text-xs text-[#7A7771] font-semibold block mb-1.5">Run in Command Prompt (CMD) as Administrator:</span>
                    <div className="p-3 bg-[#3B3A36] text-[#F8F5EE] rounded-lg font-mono text-xs select-all">
                      <span>cd /d "C:\Program Files (x86)\Fixbot" && Fixbot.exe</span>
                    </div>
                    <span className="text-[10px] text-[#A29D94] mt-1.5 block">Note: Fixbot only runs inside an elevated (Admin) Command Prompt console.</span>
                  </div>
                </div>
              </div>

              {/* Modal Footer */}
              <div className="px-6 py-4 bg-[#F8F5EE] border-t border-[#E6E2DA] flex justify-end">
                <button
                  onClick={() => setDownloadModal(prev => ({ ...prev, isOpen: false }))}
                  className="px-4 py-2 bg-[#3B3A36] hover:bg-[#3B3A36]/90 text-[#F8F5EE] rounded-lg text-xs font-semibold cursor-pointer smooth-transition shadow-sm"
                >
                  Done, let's go!
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
