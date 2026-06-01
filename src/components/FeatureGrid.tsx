import React from 'react';
import { Shield, Zap, Terminal, Cpu, Activity, HardDrive } from 'lucide-react';

interface FeatureItem {
  icon: React.ReactNode;
  title: string;
  description: string;
  badge?: string;
}

export default function FeatureGrid() {
  const features: FeatureItem[] = [
    {
      icon: <Cpu size={20} className="text-[#5E8BFF]" />,
      title: 'Fix Intelligence',
      description: 'Instead of rigid pre-written FAQ answers, Fixbot uses advanced LLMs to reason about your live OS data and solve unique problems.',
      badge: 'AI Powered'
    },
    {
      icon: <Activity size={20} className="text-[#6FBF73]" />,
      title: 'Live OS Data Analysis',
      description: 'Deep integration with your system allows Fixbot to analyze network traffic, storage drives, running processes, and registry keys.',
      badge: 'System Level'
    },
    {
      icon: <Zap size={20} className="text-[#F4A259]" />,
      title: 'Autonomous Fix Execution',
      description: "Fixbot doesn't just tell you what to do. With your permission, it can automatically execute shell commands and scripts to resolve issues.",
      badge: 'Automated'
    },
    {
      icon: <Shield size={20} className="text-[#3B3A36]" />,
      title: 'Secure & Permission-Based',
      description: 'Your system data is safe. Fixbot carefully manages what context is sent to the AI and requires your explicit approval for any modifications.',
    },
    {
      icon: <HardDrive size={20} className="text-[#3B3A36]" />,
      title: 'Zero Python Dependencies',
      description: 'Ships as a single standalone Windows executable (x86/x64). No need to install Python, Node, or configure complex virtual environments.',
    },
    {
      icon: <Terminal size={20} className="text-[#3B3A36]" />,
      title: 'Interactive Terminal Interface',
      description: 'A sleek, modern terminal interface with engaging ASCII motion graphics, ticket rush mini-games, and real-time status indicators.',
    }
  ];

  return (
    <div className="w-full max-w-6xl mx-auto px-4 mt-16 mb-8">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <h2 className="text-3xl font-semibold tracking-tight text-[#3B3A36] sm:text-4xl">
          Engineered for autonomous system support
        </h2>
        <p className="mt-4 text-base text-[#7A7771] font-medium leading-relaxed">
          Fixbot AI runs directly on your machine to intelligently diagnose and fix system issues using context from your live environment.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((feat, index) => (
          <div
            key={index}
            className="bg-[#FFFFFF] border border-[#C6C2BB] rounded-xl p-6 shadow-soft smooth-transition hover:shadow-long flex flex-col justify-between group"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="p-2 rounded-lg bg-[#F8F5EE] border border-[#E6E2DA] group-hover:border-[#C6C2BB] smooth-transition">
                  {feat.icon}
                </div>
                {feat.badge && (
                  <span className="text-[10px] uppercase font-mono tracking-wider font-semibold text-[#7A7771] bg-[#F3EFE6] border border-[#E6E2DA] px-2 py-0.5 rounded">
                    {feat.badge}
                  </span>
                )}
              </div>
              
              <h3 className="text-base font-semibold text-[#3B3A36] mb-2">{feat.title}</h3>
              <p className="text-sm text-[#7A7771] font-medium leading-relaxed">{feat.description}</p>
            </div>
            
            <div className="h-[2px] bg-transparent mt-6 group-hover:bg-[#5E8BFF]/20 w-8 smooth-transition rounded" />
          </div>
        ))}
      </div>
    </div>
  );
}

