import { motion } from 'framer-motion';
import { Compass, BookOpen, Cpu, Newspaper, Radio } from 'lucide-react';

export type ActiveTab = 'map' | 'quran' | 'cs' | 'updates';

interface NavbarProps {
  activeTab: ActiveTab;
  onTabChange: (tab: ActiveTab) => void;
  showArabicLabels: boolean;
  onToggleArabicLabels: () => void;
}

export function Navbar({
  activeTab,
  onTabChange,
  showArabicLabels,
  onToggleArabicLabels,
}: NavbarProps) {
  const navItems: { id: ActiveTab; label: string; arabic: string; icon: typeof Compass }[] = [
    { id: 'map', label: '3D Space Map', arabic: 'خريطة الفضاء', icon: Compass },
    { id: 'quran', label: 'Quran & Space Docs', arabic: 'القرآن والفضاء', icon: BookOpen },
    { id: 'cs', label: 'CS & Science Lab', arabic: 'مختبر العلوم', icon: Cpu },
    { id: 'updates', label: 'Monthly Updates', arabic: 'أخبار الفضاء', icon: Newspaper },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 glass-hud">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
        {/* Top-left Logo + Club Identity */}
        <button
          onClick={() => onTabChange('map')}
          className="group flex items-center gap-3.5 text-left cursor-pointer"
        >
          <div className="relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[#F8FAFC] p-1 shadow-lg ring-2 ring-[#6C63FF]/50 transition-all duration-300 group-hover:scale-105 group-hover:ring-[#2EC4B6]">
            <img
              src="./logo.png"
              alt="SSPY Perintis Youth Logo"
              className="h-full w-full object-contain"
            />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-display text-base font-bold tracking-tight text-[#F8FAFC] sm:text-lg">
                SSPY Islamic Science Youth
              </span>
              <span className="font-mono-tech hidden items-center gap-1.5 rounded-full bg-[#2EC4B6]/15 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#2EC4B6] ring-1 ring-[#2EC4B6]/35 sm:inline-flex">
                <span className="h-1.5 w-1.5 rounded-full bg-[#2EC4B6] animate-teal-pulse" />
                Discovery &amp; Docs
              </span>
            </div>
            <p className="mt-0.5 flex items-center gap-2 text-xs text-slate-400">
              <span className="italic">Sains Rahmatan lil &apos;Alameen</span>
              <span className="hidden text-slate-600 md:inline">•</span>
              <span className="font-mono-tech hidden items-center gap-1 text-[10px] uppercase tracking-wider text-slate-400 md:inline-flex">
                <Radio className="h-3 w-3 text-[#6C63FF]" /> NASA · AlQuran · CS Labs
              </span>
            </p>
          </div>
        </button>

        {/* Animated Navigation Tabs & Language Toggle */}
        <div className="flex flex-wrap items-center gap-2">
          <nav className="flex flex-wrap items-center gap-1 rounded-xl bg-[#1A2234]/95 p-1 ring-1 ring-white/10">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onTabChange(item.id)}
                  className={`relative flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer sm:text-sm ${
                    isActive ? 'text-[#F8FAFC] font-semibold' : 'text-slate-300 hover:text-[#F8FAFC]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavPill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-gradient-to-r from-[#6C63FF] to-[#5850EC] shadow-[0_0_20px_rgba(108,99,255,0.45)]"
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-1.5">
                    <Icon className="h-4 w-4" />
                    <span>{item.label}</span>
                    {showArabicLabels && (
                      <span className="font-arabic hidden text-xs opacity-90 xl:inline">
                        ({item.arabic})
                      </span>
                    )}
                  </span>
                </button>
              );
            })}
          </nav>

          <button
            onClick={onToggleArabicLabels}
            title="Toggle Arabic labels across navigation and maps"
            className={`font-mono-tech rounded-xl px-3 py-2 text-xs font-semibold transition-all cursor-pointer ring-1 ${
              showArabicLabels
                ? 'bg-[#2EC4B6]/15 text-[#2EC4B6] ring-[#2EC4B6]/45 hover:bg-[#2EC4B6]/25'
                : 'bg-[#1A2234] text-slate-300 ring-white/10 hover:text-white'
            }`}
          >
            {showArabicLabels ? 'EN + AR' : 'EN'}
          </button>
        </div>
      </div>
    </header>
  );
}
