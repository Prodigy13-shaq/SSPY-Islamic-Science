import { Compass, BookOpen, Newspaper, Radio } from 'lucide-react';

export type ActiveTab = 'map' | 'quran' | 'updates';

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
    { id: 'quran', label: 'Quran & Science', arabic: 'القرآن والعلم', icon: BookOpen },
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
          <div className="relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white p-1 shadow-lg ring-1 ring-[#25D162]/50 transition-all duration-300 group-hover:scale-105 group-hover:ring-[#25D162]">
            <img
              src="./logo.png"
              alt="SSPY Perintis Youth Logo"
              className="h-full w-full object-contain"
            />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-display text-base font-bold tracking-tight text-white sm:text-lg">
                SSPY Islamic Science Youth
              </span>
              <span className="font-mono-tech hidden items-center gap-1.5 rounded-full bg-[#25D162]/12 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#25D162] ring-1 ring-[#25D162]/35 sm:inline-flex">
                <span className="h-1.5 w-1.5 rounded-full bg-[#25D162] animate-emerald-pulse" />
                Observatory Live
              </span>
            </div>
            <p className="mt-0.5 flex items-center gap-2 text-xs text-neutral-400">
              <span className="italic">Sains Rahmatan lil &apos;Alameen</span>
              <span className="hidden text-neutral-600 md:inline">•</span>
              <span className="font-mono-tech hidden items-center gap-1 text-[10px] uppercase tracking-wider text-neutral-400 md:inline-flex">
                <Radio className="h-3 w-3 text-[#25D162]" /> NASA &amp; AlQuran Sync
              </span>
            </p>
          </div>
        </button>

        {/* Navigation Tabs & Language Toggle */}
        <div className="flex flex-wrap items-center gap-2">
          <nav className="flex items-center gap-1 rounded-xl bg-[#2B2B2B]/90 p-1 ring-1 ring-white/10">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onTabChange(item.id)}
                  className={`flex items-center gap-2 rounded-lg px-3 py-1.5 text-xs font-medium transition-all duration-200 cursor-pointer sm:text-sm ${
                    isActive
                      ? 'bg-[#25D162] text-[#1D1D1D] font-semibold shadow-[0_0_20px_rgba(37,209,98,0.28)]'
                      : 'text-neutral-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{item.label}</span>
                  {showArabicLabels && (
                    <span className="font-arabic hidden text-xs opacity-90 md:inline">
                      ({item.arabic})
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          <button
            onClick={onToggleArabicLabels}
            title="Toggle Arabic labels across navigation and maps"
            className={`font-mono-tech rounded-xl px-3 py-2 text-xs font-semibold transition-all cursor-pointer ring-1 ${
              showArabicLabels
                ? 'bg-[#25D162]/15 text-[#25D162] ring-[#25D162]/45 hover:bg-[#25D162]/25'
                : 'bg-[#2B2B2B] text-neutral-300 ring-white/10 hover:text-white'
            }`}
          >
            {showArabicLabels ? 'EN + AR' : 'EN'}
          </button>
        </div>
      </div>
    </header>
  );
}
