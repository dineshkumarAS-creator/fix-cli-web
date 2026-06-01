import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const steps = [
  {
    id: 1,
    title: 'Initializing FixBot',
    subtitle: 'System initialization and module loading',
    content: (
      <div className="font-mono text-[13px] sm:text-sm leading-relaxed text-[#A3A3A3]">
        <div className="text-[#F5F5F5] mb-6">C:\&gt; fixgit</div>
        <pre className="text-[#38BDF8] font-bold text-4xl sm:text-6xl mb-6 leading-none tracking-tighter" style={{ textShadow: '0 0 10px rgba(56,189,248,0.3)' }}>
{`GITPILOT`}
        </pre>
        <div className="text-[#38BDF8] font-semibold mb-8 tracking-widest text-xs sm:text-sm">
          G I T P I L O T &nbsp; &middot; &nbsp; A I - P o w e r e d &nbsp; G i t &nbsp; A s s i s t a n t
        </div>
        <div className="space-y-4 w-full max-w-md mt-12">
          <div className="flex justify-between items-center">
            <span>Initializing GitPilot</span>
            <div className="flex items-center gap-4">
              <div className="w-24 sm:w-32 h-3 bg-[#22C55E] rounded-sm"></div>
              <span className="text-[#22C55E] w-12 text-right">[ OK ]</span>
            </div>
          </div>
          <div className="flex justify-between items-center">
            <span>Loading AI engine</span>
            <div className="flex items-center gap-4">
              <div className="w-24 sm:w-32 h-3 bg-[#22C55E] rounded-sm"></div>
              <span className="text-[#22C55E] w-12 text-right">[ OK ]</span>
            </div>
          </div>
          <div className="flex justify-between items-center">
            <span>Connecting to Fix Intelligence</span>
            <div className="flex items-center gap-4">
              <div className="w-24 sm:w-32 h-3 bg-[#262626] rounded-sm overflow-hidden flex">
                <div className="w-[85%] h-full bg-[#38BDF8]"></div>
                <div className="w-[15%] h-full opacity-50 patterned-bg"></div>
              </div>
              <span className="text-white w-12 text-right">85%</span>
            </div>
          </div>
        </div>
      </div>
    )
  },
  {
    id: 2,
    title: 'System Initialization Complete',
    subtitle: 'All systems online and modules ready',
    content: (
      <div className="font-mono text-[13px] sm:text-sm leading-relaxed text-[#D4D4D4]">
        <div className="text-[#A3A3A3] mb-4 text-xs">↑ ↓ move &nbsp; Enter select</div>
        <div className="text-[#D4D4D4] mb-4">✓ Applied: Purple Theme (ASCII MOTION)</div>
        <div className="text-[#D946EF] font-bold underline mb-4">System Initialization</div>
        <div className="space-y-1 mb-4 text-[#22C55E]">
          <div>✓ Network Adapter &amp; Traffic Analysis</div>
          <div>✓ Storage Drive Deep Scan Access</div>
          <div>✓ Process Management &amp; Termination</div>
          <div>✓ System Registry &amp; Environment Variables</div>
        </div>
        <div className="text-[#22C55E] mb-6">✓ All subsystems online. Ready.</div>
        
        <div className="flex items-center gap-3 mb-4 flex-wrap">
          <span className="bg-[#9333EA] text-white px-2 py-0.5 rounded-sm">Fixbot v4.0</span>
          <span className="text-[#D946EF] font-semibold">Autonomous Support Engineer</span>
        </div>
        
        <p className="mb-4">
          Hello! I'm Fixbot - your AI-powered system support engineer. I can<br className="hidden sm:block" />
          diagnose and fix real issues on your machine.
        </p>
        <p className="mb-4">
          I use Fix Intelligence to reason about live OS data - not pre-written<br className="hidden sm:block" />
          FAQ answers. Every response is based on your actual system state.
        </p>
        <p className="mb-6">
          Tell me what's wrong and I'll analyse your system, find the root cause,<br className="hidden sm:block" />
          and walk you through the fix - or do it automatically with your permission.
        </p>
        
        <div className="text-[#A3A3A3] flex items-center gap-2 flex-wrap">
          <span>Modules active:</span>
          <span className="text-[#D946EF]">network &middot; storage &middot; dev-env &middot; system-health &middot; dependency</span>
        </div>
        <div className="mt-4 flex items-center">
          <span className="text-[#D946EF] mr-2">█</span> an<span className="animate-pulse">_</span>
        </div>
      </div>
    )
  },
  {
    id: 3,
    title: 'FixBot Terminal Ready',
    subtitle: 'Awaiting your command',
    content: (
      <div className="font-mono text-[13px] sm:text-sm leading-relaxed text-[#D4D4D4] flex flex-col h-full">
        <div className="flex-1 border border-[#1E3A8A] rounded-md p-6 sm:p-8 relative overflow-hidden bg-[#020617] min-h-[300px] flex items-center">
          {/* Stars background */}
          <div className="absolute top-4 left-8 text-[#38BDF8] text-xs">★</div>
          <div className="absolute top-10 left-32 text-[#38BDF8] text-[8px]">★</div>
          <div className="absolute top-8 left-48 text-[#64748B] text-xs">☽</div>
          <div className="absolute top-16 right-24 text-[#38BDF8] text-[10px]">★</div>
          <div className="absolute bottom-16 left-32 text-[#38BDF8] text-xs">★</div>
          <div className="absolute bottom-12 right-40 text-[#38BDF8] text-[8px]">★</div>
          <div className="absolute bottom-20 right-8 text-[#1E3A8A] text-lg">›</div>
          
          <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16 w-full">
            <div className="flex flex-col items-center">
              <pre className="text-[#A855F7] font-bold text-6xl sm:text-8xl mb-4 leading-none" style={{ textShadow: '0 0 20px rgba(168,85,247,0.4)' }}>
{`FBT`}
              </pre>
              <div className="text-[#38BDF8] font-semibold tracking-widest text-xs sm:text-sm">
                FIXBOT TERMINAL
              </div>
            </div>
            
            <div className="flex flex-col text-[#94A3B8]">
              <div className="flex items-center gap-2 mb-6">
                <span className="text-[#FBBF24]">★</span>
                <span className="text-[#F8FAFC] tracking-wider font-semibold">AI SYSTEM SUPPORT</span>
                <span className="text-[#FBBF24]">☽</span>
              </div>
              <div className="grid grid-cols-2 gap-x-8 gap-y-2 mb-8">
                <div>• network</div>
                <div>• diagnostics</div>
                <div>• installer</div>
                <div>• storage</div>
                <div>• dev-env</div>
                <div>• monitoring</div>
              </div>
              <div className="text-[#F8FAFC]">
                &gt; awaiting intelligent command...
              </div>
            </div>
          </div>
        </div>
        
        <div className="mt-6 text-xs sm:text-sm text-[#94A3B8] flex justify-between items-center">
          <div>
            Type your problem in plain English. <span className="text-[#38BDF8]">help</span> &middot; <span className="text-[#38BDF8]">scan</span> &middot; <span className="text-[#38BDF8]">tickets</span> &middot; <span className="text-[#38BDF8]">exit</span>
          </div>
        </div>
        <div className="mt-2 flex items-center text-[#D946EF]">
          █ <span className="text-white ml-2 animate-pulse">_</span>
        </div>
      </div>
    )
  },
  {
    id: 4,
    title: 'Support Bot: Ticket Rush',
    subtitle: 'Interactive support session in progress',
    content: (
      <div className="font-mono text-[13px] sm:text-sm leading-relaxed text-[#D4D4D4] h-full flex flex-col">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 sm:gap-0 mb-8 text-[#F5F5F5] font-bold">
          <div className="flex gap-4 items-center">
            <div>SCORE: <span className="text-[#FBBF24] ml-2 font-mono">231</span></div>
            <div className="flex items-center gap-2">
              <span className="text-[#38BDF8] text-xs">SPD</span>
              <div className="w-16 h-3 bg-[#262626] rounded-sm flex overflow-hidden">
                <div className="w-[30%] bg-[#38BDF8]"></div>
                <div className="w-[70%] opacity-30 patterned-bg"></div>
              </div>
            </div>
          </div>
          
          <div className="text-center text-[#D946EF] hidden md:block">
            <div className="flex items-center justify-center gap-2 mb-1">
              <span className="text-[10px]">◀</span> SUPPORT BOT: TICKET RUSH <span className="text-[10px]">▶</span>
            </div>
            <div className="text-[#F5F5F5] text-xs font-normal">BEST: <span className="ml-2 font-mono">231</span></div>
          </div>
          
          <div className="text-left sm:text-right flex gap-4 sm:block">
            <div className="text-[#EF4444] mb-1">LIVES: ♥ ♥ ♥</div>
            <div className="text-[#F5F5F5] text-xs font-normal">LEVEL: 1</div>
          </div>
        </div>
        
        <div className="h-48 sm:h-56 relative border-b border-[#D4D4D4] mb-6 flex-1">
          {/* Bot character */}
          <div className="absolute bottom-0 left-8 sm:left-16 text-[#22C55E]">
            <pre className="leading-tight text-xs sm:text-sm">
{` +---+
 |o o| BOT
 +---+
  | |
--/ \\--`}
            </pre>
          </div>
          
          {/* Enemy */}
          <div className="absolute bottom-0 right-16 sm:right-32 text-[#EF4444] text-center">
            <pre className="leading-tight text-xs sm:text-sm">
{` /oo\\
[MAD!]`}
            </pre>
          </div>
        </div>
        
        <div className="text-center text-[#A3A3A3] mb-6 tracking-widest overflow-hidden whitespace-nowrap">
          .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .
        </div>
        
        <div className="flex justify-between items-center text-[10px] sm:text-xs text-[#A3A3A3] pb-4 border-b border-[#262626] mb-4 flex-wrap gap-2">
          <div>SPACE/↑ Jump (x2!) | P Pause | Q Quit | <span className="text-[#FBBF24]">[+50pts]</span></div>
        </div>
        <div className="text-[#D946EF] flex items-center">
          █ <span className="text-white ml-2 animate-pulse">_</span>
        </div>
      </div>
    )
  }
];

export default function InteractivePlayground() {
  const [activeStep, setActiveStep] = useState(1);

  // Auto-cycle through steps
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev === steps.length ? 1 : prev + 1));
    }, 8000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="w-full max-w-6xl mx-auto px-4 mt-16 mb-24 relative z-10">
      
      {/* Pattern definition for progress bars */}
      <style dangerouslySetInnerHTML={{__html: `
        .patterned-bg {
          background-image: repeating-linear-gradient(45deg, transparent, transparent 2px, rgba(255,255,255,0.1) 2px, rgba(255,255,255,0.1) 4px);
        }
      `}} />

      <div className="bg-[#0A0A0B] rounded-2xl border border-[#262626] shadow-2xl overflow-hidden p-6 sm:p-8 md:p-10 text-white font-sans">
        
        {/* Dynamic Header based on active step */}
        <div className="flex items-center gap-4 mb-8">
          <div className="w-10 h-10 rounded-full bg-[#7C3AED] flex items-center justify-center text-white font-bold shadow-[0_0_15px_rgba(124,58,237,0.4)] shrink-0">
            {activeStep}
          </div>
          <div>
            <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              {steps[activeStep - 1].title}
            </h3>
            <p className="text-[#A3A3A3] text-sm sm:text-base">
              {steps[activeStep - 1].subtitle}
            </p>
          </div>
        </div>

        {/* Terminal Window */}
        <div className="bg-[#050505] border border-[#262626] rounded-xl overflow-hidden shadow-inner flex flex-col h-[500px]">
          
          <div className="p-6 sm:p-8 flex-1 overflow-y-auto relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStep}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="h-full w-full"
              >
                {steps[activeStep - 1].content}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Step dots for manual navigation */}
        <div className="flex justify-center gap-3 mt-8">
          {steps.map((step) => (
            <button
              key={step.id}
              onClick={() => setActiveStep(step.id)}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                activeStep === step.id 
                  ? 'bg-[#7C3AED] scale-125 shadow-[0_0_8px_rgba(124,58,237,0.6)]' 
                  : 'bg-[#333333] hover:bg-[#555555]'
              }`}
              aria-label={`Go to step ${step.id}`}
            />
          ))}
        </div>

      </div>
    </div>
  );
}
