import { useState } from 'react';
import { Check, Copy } from 'lucide-react';

export default function CopyCommand() {
  const [copied, setCopied] = useState<boolean>(false);
  const command = 'cd /d "C:\\Program Files (x86)\\Fixbot" && Fixbot.exe';
  const prefix = 'C:\\Windows\\System32>';

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text', err);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      {/* Code Container */}
      <div className="relative group rounded-lg border border-[#C6C2BB] bg-[#FFFFFF] shadow-soft overflow-hidden">
        {/* Terminal Header */}
        <div className="flex items-center justify-between px-4 py-2 bg-[#F3EFE6] border-b border-[#E6E2DA] select-none">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#A29D94] opacity-40"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-[#A29D94] opacity-40"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-[#A29D94] opacity-40"></span>
            <span className="text-[11px] font-mono text-[#7A7771] ml-2">run-fixbot</span>
          </div>
          <span className="text-[10px] uppercase tracking-wider font-mono text-[#A29D94] font-semibold">
            cmd (admin)
          </span>
        </div>

        {/* Command Body */}
        <div className="p-4 md:p-5 flex items-center justify-between gap-4 overflow-x-auto">
          <div className="flex items-center gap-3 font-mono text-sm text-[#3B3A36] select-all whitespace-nowrap scrollbar-none">
            <span className="text-[#A29D94] select-none font-semibold">{prefix}</span>
            <span>{command}</span>
          </div>

          <button
            onClick={handleCopy}
            className={`flex-shrink-0 p-2 rounded-md border smooth-transition flex items-center justify-center cursor-pointer ${
              copied
                ? 'bg-[#E6F4EA] border-[#6FBF73] text-[#6FBF73]'
                : 'bg-[#F8F5EE] border-[#C6C2BB] hover:border-[#3B3A36] text-[#7A7771] hover:text-[#3B3A36]'
            }`}
            title="Copy to clipboard"
          >
            {copied ? <Check size={16} /> : <Copy size={16} />}
          </button>
        </div>
      </div>

      <div className="mt-3 text-xs text-[#7A7771] flex items-center gap-2 justify-center font-medium bg-[#F3EFE6]/60 border border-[#C6C2BB] rounded-lg py-2.5 px-4 shadow-soft">
        <span className="w-1.5 h-1.5 rounded-full bg-[#F4A259] animate-pulse shrink-0" />
        <span>Note: Fixbot only runs in <strong>Command Prompt (CMD) as Administrator</strong>.</span>
      </div>
    </div>
  );
}
