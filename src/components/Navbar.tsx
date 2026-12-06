import { Compass, BookOpen, Newspaper, Sparkles } from 'lucide-react';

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
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#1D1D1D]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
        {/* Top-left Logo + Club Identity */}
        <button
          onClick={() => onTabChange('map')}
          className="flex items-center gap-3 text-left group cursor-pointer"
        >
          <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white p-1 shadow-md ring-1 ring-[#25D162]/40 transition-transform group-hover:scale-105">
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
              <span className="hidden rounded-full bg-[#25D162]/15 px-2 py-0.5 text-[11px] font-semibold text-[#25D162] ring-1 ring-[#25D162]/30 sm:inline-flex items-center gap-1">
                <Sparkles className="h-3 w-3" /> Space Discovery
              </span>
            </div>
            <p className="text-xs text-neutral-400 italic">
              Sains Rahmatan lil &apos;Alameen
            </p>
          </div>
        </button>

        {/* Navigation Tabs & Language Toggle */}
        <div className="flex flex-wrap items-center gap-2">
          <nav className="flex items-center gap-1 rounded-xl bg-[#2B2B2B] p-1 ring-1 ring-white/10">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onTabChange(item.id)}
                  className={`flex items-center gap-2 rounded-lg px-3 py-1.5 text-xs font-medium transition-all cursor-pointer sm:text-sm ${
                    isActive
                      ? 'bg-[#25D162] text-[#1D1D1D] font-semibold shadow-sm'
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
            className={`rounded-xl px-3 py-2 text-xs font-semibold transition-colors cursor-pointer ring-1 ${
              showArabicLabels
                ? 'bg-[#25D162]/15 text-[#25D162] ring-[#25D162]/40'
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
