import { Monitor, Download, Cpu, ShieldCheck } from 'lucide-react';

interface ArchOption {
  label: string;
  filename: string;
  size: string;
}

interface DownloadCardProps {
  onDownloadStart: (filename: string, platform: string, arch: string) => void;
}

export default function DownloadCard({ onDownloadStart }: DownloadCardProps) {
  const architectures: ArchOption[] = [
    { label: 'Download Installer (x86/x64)', filename: 'FixbotAI_x86_Setup.exe', size: '49.9 MB' },
    { label: 'Download Source Code (.zip)', filename: 'source-code.zip', size: '1.2 MB' }
  ];

  return (
    <div className="max-w-xl mx-auto px-4 mt-8">
      <div
        className="relative bg-[#FFFFFF] rounded-xl border border-[#C6C2BB] p-8 shadow-soft flex flex-col justify-between smooth-transition hover:shadow-long group"
      >
        {/* Header */}
        <div>
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2.5 rounded-lg bg-[#F3EFE6] border border-[#E6E2DA] text-[#3B3A36] group-hover:text-[#5E8BFF] smooth-transition">
              <Monitor size={24} />
            </div>
            <div>
              <h3 className="font-bold text-lg text-[#3B3A36]">Windows CMD Exclusive</h3>
              <p className="text-xs text-[#7A7771] mt-0.5">Optimized purely for administrative Command Prompt diagnostics</p>
            </div>
          </div>
          
          <div className="h-[1px] bg-[#E6E2DA] w-full mb-6" />
        </div>

        {/* Architecture Buttons */}
        <div className="space-y-3.5">
          {architectures.map((arch) => (
            <button
              key={arch.filename}
              onClick={() => onDownloadStart(arch.filename, 'Windows', arch.label.includes('Installer') ? 'x86/x64' : 'Source')}
              className="w-full flex items-center justify-between px-5 py-4 rounded-lg border border-[#E6E2DA] bg-[#F8F5EE] hover:bg-[#F3EFE6] hover:border-[#C6C2BB] text-[#3B3A36] text-sm font-semibold smooth-transition cursor-pointer text-left active:scale-[0.98]"
            >
              <div className="flex items-center gap-2.5">
                <Cpu size={15} className="text-[#7A7771]" />
                <span>{arch.label}</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-[#7A7771] font-mono">
                <span>{arch.size}</span>
                <Download size={14} className="text-[#A29D94]" />
              </div>
            </button>
          ))}
        </div>

        {/* Bottom Security Muted Stamp */}
        <div className="mt-6 flex items-center justify-center gap-1.5 text-xs text-[#A29D94] font-medium select-none">
          <ShieldCheck size={14} className="text-[#6FBF73]" />
          <span>Notarized & cryptographically signed standalone binary</span>
        </div>
      </div>
    </div>
  );
}
