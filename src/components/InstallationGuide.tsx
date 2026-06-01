import { useState } from 'react';
import { ChevronLeft, ChevronRight, Download, Shield, AlertCircle, Terminal, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface Step {
  id: number;
  title: string;
  description: string;
}

export default function InstallationGuide() {
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [defenderMoreInfo, setDefenderMoreInfo] = useState<boolean>(false);
  const [installComplete, setInstallComplete] = useState<boolean>(false);

  const steps: Step[] = [
    {
      id: 1,
      title: 'Download Fixbot AI Installer',
      description: 'Download the latest installer executable from our official GitHub releases portal.'
    },
    {
      id: 2,
      title: 'Run the Installer',
      description: 'Open the downloaded FixbotAI_x86_Setup.exe file from your downloads folder to start the setup.'
    },
    {
      id: 3,
      title: 'Windows Protected Your PC',
      description: 'If Defender SmartScreen flags the standalone exe, click "More info" and then choose "Run anyway".'
    },
    {
      id: 4,
      title: 'Allow System Changes',
      description: 'Click "Yes" when prompted by User Account Control (UAC) to permit the installer execution.'
    },
    {
      id: 5,
      title: 'Installation Complete!',
      description: 'Fixbot AI has been installed successfully. Launch it directly from your terminal or desktop shortcut.'
    }
  ];

  const handleNext = () => {
    if (currentStep < 5) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentStep > 1) {
      setCurrentStep(prev => prev - 1);
    }
  };

  // Render mock desktop and dialogs dynamically based on step index
  const renderStepMockup = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="w-full max-w-lg mx-auto bg-white rounded-lg border border-[#C6C2BB] shadow-soft overflow-hidden">
            {/* Browser Address Bar */}
            <div className="bg-[#F3EFE6] border-b border-[#E6E2DA] px-4 py-2 flex items-center gap-2 select-none text-[11px] font-mono text-[#7A7771]">
              <div className="flex gap-1">
                <span className="w-2 h-2 rounded-full bg-[#C6C2BB]" />
                <span className="w-2 h-2 rounded-full bg-[#C6C2BB]" />
                <span className="w-2 h-2 rounded-full bg-[#C6C2BB]" />
              </div>
              <div className="bg-[#FFFFFF] border border-[#E6E2DA] rounded px-3 py-0.5 flex-grow truncate text-left">
                github.com/dineshkumarAS-creator/fixbot-ai/releases/tag/v4.0
              </div>
            </div>

            {/* GitHub Page Content */}
            <div className="p-5 text-left font-sans text-xs">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h4 className="text-[13px] font-bold text-[#3B3A36] flex items-center gap-1.5">
                    fixbot-ai <span className="text-[#7A7771] font-normal">/ Releases</span>
                  </h4>
                  <div className="text-[18px] font-bold text-[#3B3A36] mt-1.5 flex items-center gap-2">
                    v4.0
                    <span className="text-[10px] bg-[#6FBF73]/15 text-[#6FBF73] border border-[#6FBF73]/30 px-2 py-0.5 rounded-full font-semibold">
                      Latest
                    </span>
                  </div>
                  <p className="text-[#7A7771] mt-1 text-[11px]">Fixbot v4.0 – Windows x86/x64 Setup</p>
                </div>
              </div>

              {/* Assets list */}
              <div className="border border-[#E6E2DA] rounded-lg divide-y divide-[#E6E2DA] overflow-hidden mb-4">
                <div className="p-3 bg-[#F8F5EE] font-semibold text-[#3B3A36] flex items-center gap-1.5">
                  <span>📦 Assets</span>
                  <span className="bg-[#C6C2BB] text-[#FFFFFF] text-[10px] px-1.5 py-0.2 rounded-full">3</span>
                </div>
                <div className="p-3 hover:bg-[#F8F5EE]/50 flex items-center justify-between cursor-pointer group transition-colors">
                  <span className="text-[#5E8BFF] font-semibold flex items-center gap-2">
                    📄 FixbotAI_x86_Setup.exe
                  </span>
                  <span className="text-[#7A7771] font-mono text-[10px]">49.9 MB</span>
                </div>
                <div className="p-3 hover:bg-[#F8F5EE]/50 flex items-center justify-between">
                  <span className="text-[#7A7771] flex items-center gap-2">
                    📄 Source code (zip)
                  </span>
                </div>
                <div className="p-3 hover:bg-[#F8F5EE]/50 flex items-center justify-between">
                  <span className="text-[#7A7771] flex items-center gap-2">
                    📄 Source code (tar.gz)
                  </span>
                </div>
              </div>

              {/* Actions footer */}
              <button
                onClick={handleNext}
                className="w-full bg-[#5E8BFF] hover:bg-[#5E8BFF]/95 text-white font-semibold py-3 px-4 rounded-lg flex items-center justify-center gap-2 shadow-soft hover:shadow-long transition-all active:scale-[0.99] cursor-pointer"
              >
                <Download size={15} />
                Download FixbotAI_x86_Setup.exe (49.9 MB)
              </button>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="w-full max-w-lg mx-auto aspect-[4/3] rounded-lg border border-[#C6C2BB] bg-[#5E8BFF]/10 shadow-soft overflow-hidden relative flex flex-col justify-between p-4 group select-none">
            {/* Desktop Background Art */}
            <div className="absolute inset-0 bg-gradient-to-tr from-[#3B3A36]/10 to-[#5E8BFF]/20 pointer-events-none z-0" />

            {/* Desktop Icon */}
            <button
              onClick={handleNext}
              className="relative z-10 w-24 p-3 rounded-lg border border-transparent hover:bg-white/10 hover:border-white/20 transition-all flex flex-col items-center gap-1.5 cursor-pointer text-center group/icon"
            >
              <div className="w-12 h-12 bg-[#3B3A36] rounded-xl flex items-center justify-center border border-[#C6C2BB] shadow-soft group-hover/icon:scale-105 transition-transform">
                <Terminal size={22} className="text-[#5E8BFF]" />
              </div>
              <span className="text-[11px] font-semibold text-[#3B3A36] break-all line-clamp-2">
                FixbotAI_x86_Setup.exe
              </span>
            </button>

            {/* Hint message */}
            <div className="relative z-10 bg-white/90 backdrop-blur-sm border border-[#C6C2BB] rounded-lg p-2.5 text-center text-xs text-[#7A7771] font-medium max-w-[280px] mx-auto mb-2">
              Double-click the installer icon on your Windows Desktop to run the wizard.
            </div>
          </div>
        );

      case 3:
        return (
          <div className="w-full max-w-lg mx-auto aspect-[4/3] rounded-lg border border-[#C6C2BB] bg-[#5E8BFF]/5 shadow-soft overflow-hidden relative flex items-center justify-center p-6 select-none">
            {/* Mock Windows Defender smartscreen blue box */}
            <div className="w-full max-w-sm bg-[#005A9E] text-white rounded-md shadow-long overflow-hidden border border-[#004B87]">
              {/* Header bar */}
              <div className="flex justify-between items-center px-4 py-2 border-b border-[#004B87]">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-white/80">Windows Defender SmartScreen</span>
                <span className="text-white/60 hover:text-white cursor-pointer text-xs font-bold">✕</span>
              </div>
              
              <div className="p-5 text-left text-xs">
                <h4 className="text-[16px] font-light leading-tight mb-4">Windows protected your PC</h4>
                <p className="text-white/90 leading-relaxed mb-6 font-light">
                  Microsoft Defender SmartScreen prevented an unrecognized app from starting. Running this app might put your PC at risk.
                </p>

                {/* More info toggle section */}
                {!defenderMoreInfo ? (
                  <button
                    onClick={() => setDefenderMoreInfo(true)}
                    className="text-white/80 hover:text-white underline font-semibold cursor-pointer py-1 block mb-6 text-left"
                  >
                    More info
                  </button>
                ) : (
                  <div className="bg-black/15 rounded p-3 mb-6 font-mono text-[11px] space-y-1.5 text-white/90 border border-white/10">
                    <div><span className="text-white/60 font-sans">App:</span> FixbotAI_x86_Setup.exe</div>
                    <div><span className="text-white/60 font-sans">Publisher:</span> Unknown Publisher</div>
                  </div>
                )}

                {/* Footer Buttons */}
                <div className="flex justify-end gap-3 mt-4">
                  {defenderMoreInfo && (
                    <button
                      onClick={() => {
                        handleNext();
                      }}
                      className="px-4 py-2 bg-white/10 hover:bg-white/20 border border-white/20 hover:border-white/30 text-white rounded text-xs font-semibold transition-colors cursor-pointer"
                    >
                      Run anyway
                    </button>
                  )}
                  <button
                    onClick={() => {
                      setDefenderMoreInfo(false);
                      setCurrentStep(2);
                    }}
                    className="px-4 py-2 bg-white hover:bg-white/90 text-[#005A9E] rounded text-xs font-bold transition-colors cursor-pointer shadow"
                  >
                    Don't run
                  </button>
                </div>
              </div>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="w-full max-w-lg mx-auto aspect-[4/3] rounded-lg border border-[#C6C2BB] bg-[#3B3A36]/10 shadow-soft overflow-hidden relative flex items-center justify-center p-6 select-none">
            {/* UAC Dialog Box */}
            <div className="w-full max-w-md bg-[#FFF9E6] border border-[#F4A259] rounded-lg shadow-long overflow-hidden">
              {/* UAC Titlebar */}
              <div className="bg-[#FFF2CC] border-b border-[#F4A259]/30 px-4 py-2.5 flex items-center justify-between text-[#3B3A36] text-[11px] font-semibold select-none">
                <div className="flex items-center gap-1.5">
                  <Shield size={13} className="text-[#F4A259] fill-[#F4A259]/20" />
                  <span>User Account Control</span>
                </div>
                <span className="text-[#A29D94] text-xs font-bold">✕</span>
              </div>

              {/* UAC Body */}
              <div className="p-5 text-left text-xs text-[#3B3A36]">
                <h4 className="text-[14px] font-semibold text-[#3B3A36] leading-snug mb-3">
                  Do you want to allow this app from an unknown publisher to make changes to your device?
                </h4>

                <div className="bg-white/80 border border-[#E6E2DA] rounded-lg p-3.5 mb-5 space-y-1.5 text-[11px] font-mono">
                  <div><span className="text-[#7A7771] font-sans">App name:</span> FixbotAI_x86_Setup.exe</div>
                  <div><span className="text-[#7A7771] font-sans">Publisher:</span> Unknown</div>
                  <div><span className="text-[#7A7771] font-sans">File origin:</span> Hard drive on this computer</div>
                </div>

                {/* Buttons Action */}
                <div className="flex justify-end gap-3.5 pt-1 border-t border-[#E6E2DA]">
                  <button
                    onClick={() => {
                      handleNext();
                    }}
                    className="px-6 py-2 bg-[#5E8BFF] hover:bg-[#5E8BFF]/95 text-white font-bold rounded shadow-sm hover:shadow-soft active:scale-[0.98] transition-all cursor-pointer"
                  >
                    Yes
                  </button>
                  <button
                    onClick={() => {
                      setCurrentStep(3);
                    }}
                    className="px-6 py-2 bg-white border border-[#C6C2BB] hover:bg-[#F3EFE6] text-[#7A7771] font-semibold rounded active:scale-[0.98] transition-all cursor-pointer"
                  >
                    No
                  </button>
                </div>
              </div>
            </div>
          </div>
        );

      case 5:
        return (
          <div className="w-full max-w-lg mx-auto aspect-[4/3] rounded-lg border border-[#C6C2BB] bg-[#F8F5EE]/40 shadow-soft overflow-hidden relative flex items-center justify-center p-6 select-none">
            {/* Setup Wizard Box */}
            <div className="w-full max-w-md bg-white border border-[#C6C2BB] rounded-lg shadow-long overflow-hidden">
              {/* Wizard Titlebar */}
              <div className="bg-[#F3EFE6] border-b border-[#E6E2DA] px-4 py-2 flex items-center justify-between text-[#3B3A36] text-[10px] font-semibold">
                <span className="flex items-center gap-1"><Terminal size={11} className="text-[#5E8BFF]" /> FixBot AI Setup</span>
                <span className="text-[#A29D94] text-xs">✕</span>
              </div>

              {/* Wizard Content */}
              <div className="p-6 text-left flex gap-5 items-start">
                <div className="w-16 h-16 bg-[#F8F5EE] border border-[#C6C2BB] rounded-xl flex-shrink-0 flex items-center justify-center text-[#5E8BFF] shadow-soft">
                  <CheckCircle2 size={32} className="text-[#6FBF73]" />
                </div>
                
                <div className="space-y-2">
                  <h4 className="text-[16px] font-bold text-[#3B3A36]">Installation Complete!</h4>
                  <p className="text-xs text-[#7A7771] leading-relaxed font-medium">
                    FixBot AI has been installed successfully on your system. A shortcut has been added to your desktop.
                  </p>
                  
                  <div className="pt-2 flex items-center gap-2">
                    <input
                      type="checkbox"
                      id="launch-checkbox"
                      checked={installComplete}
                      onChange={(e) => setInstallComplete(e.target.checked)}
                      className="rounded border-[#C6C2BB] text-[#5E8BFF] focus:ring-[#5E8BFF] cursor-pointer"
                    />
                    <label htmlFor="launch-checkbox" className="text-xs text-[#3B3A36] font-semibold cursor-pointer">
                      Launch FixBot AI
                    </label>
                  </div>
                </div>
              </div>

              {/* Wizard Footer */}
              <div className="bg-[#F8F5EE] border-t border-[#E6E2DA] px-6 py-3.5 flex justify-end">
                <button
                  onClick={() => {
                    setInstallComplete(true);
                    setCurrentStep(1);
                    setDefenderMoreInfo(false);
                  }}
                  className="px-6 py-2 bg-[#3B3A36] hover:bg-[#3B3A36]/90 text-white font-bold rounded shadow-sm hover:shadow-soft active:scale-[0.98] transition-all cursor-pointer text-xs"
                >
                  Finish
                </button>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="w-full max-w-5xl mx-auto px-4 mt-20 mb-8" id="installation-guide">
      <div className="bg-white rounded-xl border border-[#C6C2BB] shadow-soft p-6 md:p-8">
        
        {/* Component Header */}
        <div className="text-center max-w-2xl mx-auto mb-8">
          <span className="text-[10px] uppercase font-mono tracking-widest font-bold bg-[#5E8BFF]/10 text-[#5E8BFF] border border-[#5E8BFF]/20 px-2.5 py-1 rounded-full">
            Quick Start Guide
          </span>
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-[#3B3A36] mt-3">
            5-Step Windows Installation Guide
          </h2>
          <p className="mt-2 text-sm text-[#7A7771] font-medium leading-relaxed">
            Follow the interactive system prompts simulator below to get FixBot AI up and running on your Windows device securely.
          </p>
        </div>

        {/* Step Indicator Bullets */}
        <div className="max-w-xl mx-auto mb-8 relative flex items-center justify-between select-none">
          {/* Progress Timeline Line */}
          <div className="absolute left-0 right-0 h-[2px] bg-[#E6E2DA] z-0" />
          <div
            className="absolute left-0 h-[2px] bg-[#5E8BFF] z-0 transition-all duration-300"
            style={{ width: `${((currentStep - 1) / 4) * 100}%` }}
          />

          {steps.map((step) => {
            const isActive = currentStep === step.id;
            const isCompleted = currentStep > step.id;
            return (
              <button
                key={step.id}
                onClick={() => setCurrentStep(step.id)}
                className={`relative z-10 w-8 h-8 rounded-full flex items-center justify-center font-mono text-xs font-bold transition-all border cursor-pointer ${
                  isActive
                    ? 'bg-[#5E8BFF] text-white border-[#5E8BFF] scale-110 shadow-sm'
                    : isCompleted
                    ? 'bg-[#6FBF73] text-white border-[#6FBF73]'
                    : 'bg-white text-[#7A7771] border-[#C6C2BB] hover:border-[#7A7771]'
                }`}
              >
                {isCompleted ? '✓' : step.id}
              </button>
            );
          })}
        </div>

        {/* Dynamic Display Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#F8F5EE]/30 border border-[#E6E2DA] rounded-xl p-6 md:p-8">
          
          {/* Text Description Left Column */}
          <div className="lg:col-span-5 text-left flex flex-col justify-between h-full min-h-[160px]">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="text-xs uppercase font-mono tracking-wider font-bold text-[#A29D94]">
                  Step {currentStep} of 5
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#E6E2DA]" />
                <span className="text-[11px] text-[#A29D94] font-medium font-mono">
                  {currentStep === 1 && 'GitHub Portal'}
                  {currentStep === 2 && 'Desktop Launcher'}
                  {currentStep === 3 && 'Defender Safe Bypass'}
                  {currentStep === 4 && 'UAC Privilege Grant'}
                  {currentStep === 5 && 'Setup Finish'}
                </span>
              </div>
              
              <h3 className="text-lg font-bold text-[#3B3A36] mb-3">
                {steps[currentStep - 1].title}
              </h3>
              <p className="text-sm text-[#7A7771] font-medium leading-relaxed">
                {steps[currentStep - 1].description}
              </p>
            </div>

            {/* Interactive Hints info alerts */}
            <div className="mt-6 p-4 rounded-lg bg-[#FFFFFF] border border-[#E6E2DA] text-xs font-medium text-[#7A7771] flex items-start gap-2.5">
              <AlertCircle size={15} className="text-[#F4A259] flex-shrink-0 mt-0.5" />
              <div>
                {currentStep === 1 && 'Note: FixBot stands as an open-source development project. Downloads originate directly from verified compiled GitHub Release hooks.'}
                {currentStep === 2 && 'Note: Simply trigger the executable binary. In most setups, user account bounds require standard admin checks to index directories.'}
                {currentStep === 3 && 'Clicking "More info" is required to reveal the "Run anyway" bypass action. This popup occurs because the standalone binary lacks an expensive Microsoft Publisher Certificate.'}
                {currentStep === 4 && 'The system prompts UAC validation to register the `fix` path globally in your CMD/PowerShell environments.'}
                {currentStep === 5 && 'Success! Note that Fixbot only runs in Command Prompt (CMD) as Administrator. Run: cd /d "C:\\Program Files (x86)\\Fixbot" && Fixbot.exe'}
              </div>
            </div>
          </div>

          {/* Graphical Dialog Preview Right Column */}
          <div className="lg:col-span-7 flex justify-center w-full">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStep}
                initial={{ opacity: 0, scale: 0.98, y: 5 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98, y: -5 }}
                transition={{ duration: 0.2 }}
                className="w-full"
              >
                {renderStepMockup()}
              </motion.div>
            </AnimatePresence>
          </div>

        </div>

        {/* Step Navigation Controls Footer */}
        <div className="flex items-center justify-between border-t border-[#E6E2DA] pt-6 mt-8">
          <button
            onClick={handlePrev}
            disabled={currentStep === 1}
            className={`px-4 py-2.5 rounded-lg border text-xs font-bold flex items-center gap-1.5 transition-all select-none cursor-pointer active:scale-95 ${
              currentStep === 1
                ? 'bg-[#F3EFE6] border-[#E6E2DA] text-[#A29D94] cursor-not-allowed'
                : 'bg-white border-[#C6C2BB] text-[#7A7771] hover:text-[#3B3A36] hover:border-[#3B3A36] shadow-sm'
            }`}
          >
            <ChevronLeft size={14} />
            Previous Step
          </button>

          <span className="text-[11px] font-mono font-bold text-[#A29D94] uppercase select-none">
            Interactive Simulator
          </span>

          <button
            onClick={handleNext}
            disabled={currentStep === 5}
            className={`px-4 py-2.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all select-none cursor-pointer active:scale-95 ${
              currentStep === 5
                ? 'bg-[#F3EFE6] border-[#E6E2DA] text-[#A29D94] cursor-not-allowed'
                : 'bg-[#3B3A36] text-white hover:bg-[#5E8BFF] shadow-sm'
            }`}
          >
            Next Step
            <ChevronRight size={14} />
          </button>
        </div>

      </div>
    </div>
  );
}
