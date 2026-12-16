import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, BookOpen, Compass, Cpu, Sparkles } from 'lucide-react';
import { Navbar, ActiveTab } from './components/Navbar';
import { SpaceMap3D } from './components/SpaceMap3D';
import { QuranScienceHub } from './components/QuranScienceHub';
import { CsScienceLab } from './components/CsScienceLab';
import { MonthlyUpdates } from './components/MonthlyUpdates';

export function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('map');
  const [showArabicLabels, setShowArabicLabels] = useState<boolean>(true);

  return (
    <div className="min-h-screen bg-[#121826] text-[#F8FAFC] cosmic-glow flex flex-col">
      <Navbar
        activeTab={activeTab}
        onTabChange={setActiveTab}
        showArabicLabels={showArabicLabels}
        onToggleArabicLabels={() => setShowArabicLabels((prev) => !prev)}
      />

      {/* Modern SaaS Discovery + Documentation Hero Banner on Landing Tab */}
      {activeTab === 'map' && (
        <section className="mx-auto w-full max-w-7xl px-4 pt-6 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="relative overflow-hidden rounded-3xl glass-card p-6 sm:p-8"
          >
            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#6C63FF]/20 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 left-1/3 h-64 w-64 rounded-full bg-[#2EC4B6]/15 blur-3xl" />

            <div className="relative z-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <span className="font-mono-tech inline-flex items-center gap-1.5 rounded-full bg-[#6C63FF]/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#2EC4B6] ring-1 ring-[#6C63FF]/40">
                  <Sparkles className="h-3.5 w-3.5 text-[#6C63FF]" />
                  Explore · Document · Experiment
                </span>
                <h1 className="font-display mt-3 text-3xl font-bold leading-tight text-[#F8FAFC] sm:text-4xl">
                  Space Discovery, <span className="gradient-text">Quranic Reflection</span> &amp; Computational Science
                </h1>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                  An interactive science observatory and documentation portal for{' '}
                  <strong className="text-[#F8FAFC]">SSPY Islamic Science Youth</strong> — combining real-time 3D orbital mechanics, verified Quranic Ayat, Python space simulations, and live NASA feeds.
                </p>

                <div className="mt-5 flex flex-wrap gap-2.5">
                  <button
                    onClick={() => setActiveTab('quran')}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#6C63FF] px-4 py-2.5 text-xs font-semibold text-[#F8FAFC] shadow-[0_0_24px_rgba(108,99,255,0.4)] transition-transform hover:scale-[1.02] cursor-pointer sm:text-sm"
                  >
                    <BookOpen className="h-4 w-4" />
                    Explore Quran &amp; Space Docs
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => setActiveTab('cs')}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#2EC4B6]/15 px-4 py-2.5 text-xs font-semibold text-[#2EC4B6] ring-1 ring-[#2EC4B6]/40 transition-colors hover:bg-[#2EC4B6]/25 cursor-pointer sm:text-sm"
                  >
                    <Cpu className="h-4 w-4" />
                    Launch CS &amp; Science Simulators
                  </button>
                </div>
              </div>

              {/* Quick Feature Stats */}
              <div className="grid grid-cols-3 gap-2.5 sm:gap-3 lg:w-80">
                <div className="rounded-2xl bg-[#121826]/85 p-3.5 ring-1 ring-white/10">
                  <Compass className="h-4 w-4 text-[#6C63FF]" />
                  <div className="font-display mt-2 text-lg font-bold text-[#F8FAFC]">3D</div>
                  <div className="font-mono-tech text-[10px] text-slate-400">Kepler Map</div>
                </div>
                <div className="rounded-2xl bg-[#121826]/85 p-3.5 ring-1 ring-white/10">
                  <BookOpen className="h-4 w-4 text-[#2EC4B6]" />
                  <div className="font-display mt-2 text-lg font-bold text-[#F8FAFC]">10+</div>
                  <div className="font-mono-tech text-[10px] text-slate-400">Ayah Docs</div>
                </div>
                <div className="rounded-2xl bg-[#121826]/85 p-3.5 ring-1 ring-white/10">
                  <Cpu className="h-4 w-4 text-[#6C63FF]" />
                  <div className="font-display mt-2 text-lg font-bold text-[#F8FAFC]">4</div>
                  <div className="font-mono-tech text-[10px] text-slate-400">CS Labs</div>
                </div>
              </div>
            </div>
          </motion.div>
        </section>
      )}

      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
          >
            {activeTab === 'map' && <SpaceMap3D showArabicLabels={showArabicLabels} />}
            {activeTab === 'quran' && <QuranScienceHub />}
            {activeTab === 'cs' && <CsScienceLab />}
            {activeTab === 'updates' && <MonthlyUpdates />}
          </motion.div>
        </AnimatePresence>
      </main>

      <footer className="border-t border-white/10 bg-[#121826] py-5 text-center text-xs text-slate-400">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 sm:flex-row sm:px-6">
          <span>
            <strong className="text-[#F8FAFC]">SSPY Islamic Science Youth</strong> · Persatuan Saintis Muslim Malaysia
          </span>
          <span className="font-medium text-[#2EC4B6]">Sains Rahmatan lil &apos;Alameen</span>
        </div>
      </footer>
    </div>
  );
}

export default App;
