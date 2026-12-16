import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Atom,
  BookOpen,
  Check,
  CheckCircle2,
  Copy,
  FlaskConical,
  Microscope,
  Search,
  Sparkles,
} from 'lucide-react';
import { QURAN_SCIENCE_MODULES, QuranScienceModule } from '../data/quranScienceData';
import { fetchVerifiedAyah, QuranAyahResponse } from '../services/spaceApis';

const STORAGE_KEY = 'sspy_completed_labs_v1';

export function QuranScienceHub() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeModule, setActiveModule] = useState<QuranScienceModule>(
    QURAN_SCIENCE_MODULES[0]
  );
  const [verifiedAyahMap, setVerifiedAyahMap] = useState<
    Record<string, QuranAyahResponse>
  >({});
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [completedLabs, setCompletedLabs] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const categories = [
    'All',
    ...Array.from(new Set(QURAN_SCIENCE_MODULES.map((m) => m.category))),
  ];

  const filteredModules = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return QURAN_SCIENCE_MODULES.filter((m) => {
      const matchesCat = selectedCategory === 'All' || m.category === selectedCategory;
      const matchesSearch =
        !q ||
        m.title.toLowerCase().includes(q) ||
        m.surahName.toLowerCase().includes(q) ||
        m.ayahRef.includes(q) ||
        m.modernDiscovery.milestone.toLowerCase().includes(q) ||
        m.clubExperiment.title.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  useEffect(() => {
    const key = activeModule.id;
    if (verifiedAyahMap[key]) return;
    let cancelled = false;
    fetchVerifiedAyah(activeModule.surahNumber, activeModule.ayahNumber).then(
      (res) => {
        if (!cancelled && res) {
          setVerifiedAyahMap((prev) => ({ ...prev, [key]: res }));
        }
      }
    );
    return () => {
      cancelled = true;
    };
  }, [activeModule, verifiedAyahMap]);

  const toggleLabComplete = (id: string) => {
    setCompletedLabs((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore storage quota errors
      }
      return next;
    });
  };

  const liveAyah = verifiedAyahMap[activeModule.id];
  const arabicText = liveAyah?.arabic ?? activeModule.arabicTextFallback;
  const englishText = liveAyah?.english ?? activeModule.englishTranslationFallback;
  const isLabDone = completedLabs.includes(activeModule.id);
  const progressPct = Math.round(
    (completedLabs.length / QURAN_SCIENCE_MODULES.length) * 100
  );

  const handleCopyAyah = async () => {
    const payload = `${arabicText}\n\n"${englishText}"\n— Surah ${activeModule.surahName} (${activeModule.ayahRef})`;
    try {
      await navigator.clipboard.writeText(payload);
      setCopiedId(activeModule.id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <section className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
      {/* Section Header + Progress Tracker */}
      <div className="mb-6 rounded-2xl glass-card p-6">
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
          <div>
            <span className="font-mono-tech inline-flex items-center gap-1.5 rounded-full bg-[#2EC4B6]/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#2EC4B6] ring-1 ring-[#2EC4B6]/35">
              <BookOpen className="h-3.5 w-3.5" /> Tadabbur &amp; Space Science Documentation
            </span>
            <h1 className="font-display mt-2 text-2xl font-bold text-[#F8FAFC] sm:text-3xl">
              Quran &amp; Modern Space Science
            </h1>
            <p className="mt-1 max-w-2xl text-sm text-slate-300">
              Structured scientific documentation linking verified Quranic Ayat with observational proof, physics equations, and hands-on club experiments.
            </p>
          </div>

          {/* Club Lab Progress Card */}
          <div className="min-w-[240px] rounded-xl bg-[#121826] p-4 ring-1 ring-white/10">
            <div className="flex items-center justify-between text-xs">
              <span className="font-mono-tech uppercase tracking-wider text-slate-400">
                Club Lab Progress
              </span>
              <span className="font-mono-tech font-bold text-[#2EC4B6]">
                {completedLabs.length}/{QURAN_SCIENCE_MODULES.length} ({progressPct}%)
              </span>
            </div>
            <div className="mt-2 h-2 overflow-hidden rounded-full bg-[#1A2234]">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#6C63FF] to-[#2EC4B6] transition-all duration-500"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        </div>

        {/* Search & Category Filter */}
        <div className="mt-5 flex flex-col gap-3 border-t border-white/10 pt-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-1.5">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-xl px-3 py-1.5 text-xs font-medium transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[#6C63FF] text-[#F8FAFC] font-semibold shadow-[0_0_16px_rgba(108,99,255,0.35)]'
                    : 'bg-[#121826] text-slate-300 hover:text-white ring-1 ring-white/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Surah, law, or lab..."
              className="w-full rounded-xl bg-[#121826] py-1.5 pl-9 pr-3 text-xs text-[#F8FAFC] placeholder-slate-500 ring-1 ring-white/10 focus:outline-none focus:ring-[#6C63FF]"
            />
          </div>
        </div>
      </div>

      {/* Main Split Documentation Layout */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left Topic Selector Sidebar */}
        <div className="space-y-2.5 lg:col-span-4">
          {filteredModules.length === 0 ? (
            <div className="rounded-2xl glass-card p-6 text-center text-xs text-slate-400">
              No modules match &ldquo;{searchQuery}&rdquo;.
            </div>
          ) : (
            filteredModules.map((mod) => {
              const isSelected = activeModule.id === mod.id;
              const modDone = completedLabs.includes(mod.id);
              return (
                <button
                  key={mod.id}
                  onClick={() => setActiveModule(mod)}
                  className={`w-full rounded-2xl p-4 text-left transition-all cursor-pointer ring-1 ${
                    isSelected
                      ? 'bg-[#1A2234] ring-[#6C63FF] shadow-[0_0_24px_rgba(108,99,255,0.18)]'
                      : 'bg-[#1A2234]/55 ring-white/10 hover:bg-[#1A2234]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-tech text-[10px] font-semibold uppercase tracking-wider text-[#2EC4B6]">
                      {mod.category}
                    </span>
                    <div className="flex items-center gap-1.5">
                      {modDone && (
                        <CheckCircle2 className="h-3.5 w-3.5 text-[#2EC4B6]" />
                      )}
                      <span className="font-mono-tech rounded-md bg-[#121826] px-2 py-0.5 text-[10px] text-slate-300">
                        {mod.surahName} {mod.ayahRef}
                      </span>
                    </div>
                  </div>
                  <h3 className="font-display mt-1.5 text-base font-bold text-[#F8FAFC]">
                    {mod.title}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs text-slate-400">
                    {mod.modernDiscovery.milestone} · Lab: {mod.clubExperiment.title}
                  </p>
                </button>
              );
            })
          )}
        </div>

        {/* Right Detailed Documentation Article */}
        <motion.div
          key={activeModule.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28 }}
          className="space-y-5 lg:col-span-8"
        >
          {/* 1. Quranic Ayah Card */}
          <div className="rounded-2xl bg-gradient-to-br from-[#1A2234] via-[#1B213B] to-[#13222F] p-6 ring-1 ring-[#6C63FF]/40">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono-tech inline-flex items-center gap-1.5 text-xs font-semibold text-[#2EC4B6]">
                <Sparkles className="h-4 w-4 text-[#6C63FF]" />
                Surah {activeModule.surahName} ({activeModule.ayahRef})
              </span>

              <div className="flex items-center gap-2">
                {liveAyah && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#2EC4B6]/15 px-2.5 py-0.5 text-[11px] font-medium text-[#2EC4B6]">
                    <CheckCircle2 className="h-3 w-3" /> Verified via AlQuran Cloud
                  </span>
                )}
                <button
                  onClick={handleCopyAyah}
                  className="inline-flex items-center gap-1 rounded-lg bg-[#121826]/80 px-2.5 py-1 text-[11px] font-medium text-slate-200 ring-1 ring-white/10 hover:ring-[#2EC4B6] cursor-pointer"
                >
                  {copiedId === activeModule.id ? (
                    <>
                      <Check className="h-3 w-3 text-[#2EC4B6]" /> Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" /> Copy Ayah
                    </>
                  )}
                </button>
              </div>
            </div>

            <p
              dir="rtl"
              className="font-arabic mt-4 text-right text-2xl leading-loose text-[#F8FAFC] sm:text-3xl"
            >
              {arabicText}
            </p>

            <p className="mt-4 border-l-2 border-[#6C63FF] pl-4 text-sm italic leading-relaxed text-slate-200 sm:text-base">
              &ldquo;{englishText}&rdquo;
            </p>

            <p className="mt-4 rounded-xl bg-[#121826]/75 p-3 text-xs leading-relaxed text-slate-300">
              <strong className="text-[#2EC4B6]">Scholarly Tadabbur &amp; Explanation:</strong>{' '}
              {activeModule.tadabburNote}
            </p>
          </div>

          {/* 2. Modern Discovery + Theory Grid */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="rounded-2xl glass-card p-5 transition-colors hover:border-[#6C63FF]/40">
              <div className="font-mono-tech mb-3 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-[#2EC4B6]">
                <Microscope className="h-4 w-4" /> Modern Discovery &amp; Proof
              </div>
              <h3 className="font-display text-lg font-bold text-[#F8FAFC]">
                {activeModule.modernDiscovery.milestone}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-300 sm:text-sm">
                {activeModule.modernDiscovery.evidence}
              </p>
              <div className="mt-4 rounded-xl bg-[#121826] p-2.5 text-[11px] text-slate-400">
                <strong className="text-slate-200">Key Observers:</strong>{' '}
                {activeModule.modernDiscovery.yearOrObserver}
              </div>
            </div>

            <div className="rounded-2xl glass-card p-5 transition-colors hover:border-[#6C63FF]/40">
              <div className="font-mono-tech mb-3 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-[#6C63FF]">
                <Atom className="h-4 w-4" /> Theory &amp; Justification
              </div>
              <h3 className="font-display text-lg font-bold text-[#F8FAFC]">
                {activeModule.theoryJustification.concept}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-300 sm:text-sm">
                {activeModule.theoryJustification.explanation}
              </p>
              <div className="font-mono-tech mt-4 rounded-xl bg-[#121826] p-2.5 text-xs text-[#2EC4B6]">
                {activeModule.theoryJustification.keyEquationOrLaw}
              </div>
            </div>
          </div>

          {/* 3. Hands-On SSPY Club Experiment */}
          <div className="rounded-2xl glass-card p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="font-mono-tech flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-[#2EC4B6]">
                <FlaskConical className="h-4 w-4" /> SSPY Club Hands-On Experiment
              </div>
              <div className="flex items-center gap-2">
                <span className="font-mono-tech rounded-full bg-[#121826] px-3 py-1 text-[11px] text-slate-300">
                  {activeModule.clubExperiment.duration}
                </span>
                <button
                  onClick={() => toggleLabComplete(activeModule.id)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition-all cursor-pointer ${
                    isLabDone
                      ? 'bg-[#2EC4B6] text-[#121826]'
                      : 'bg-[#121826] text-slate-200 ring-1 ring-white/15 hover:ring-[#6C63FF]'
                  }`}
                >
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  {isLabDone ? 'Completed at Club' : 'Mark Lab Completed'}
                </button>
              </div>
            </div>

            <h3 className="font-display mt-2 text-xl font-bold text-[#F8FAFC]">
              {activeModule.clubExperiment.title}
            </h3>

            <div className="mt-4 grid grid-cols-1 gap-5 md:grid-cols-12">
              <div className="rounded-xl bg-[#121826] p-4 md:col-span-4">
                <h4 className="font-mono-tech mb-2 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  Materials Needed
                </h4>
                <ul className="space-y-1.5 text-xs text-slate-200">
                  {activeModule.clubExperiment.materials.map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#6C63FF]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="md:col-span-8">
                <h4 className="font-mono-tech mb-2 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  Step-by-Step Procedure
                </h4>
                <ol className="space-y-2 text-xs text-slate-200 sm:text-sm">
                  {activeModule.clubExperiment.steps.map((step, i) => (
                    <li key={i} className="flex gap-3">
                      <span className="font-mono-tech flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#6C63FF]/25 text-[11px] font-bold text-[#2EC4B6]">
                        {i + 1}
                      </span>
                      <span className="leading-relaxed">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            <div className="mt-4 rounded-xl bg-[#2EC4B6]/10 p-3.5 text-xs leading-relaxed text-slate-100 ring-1 ring-[#2EC4B6]/30">
              <strong className="text-[#2EC4B6]">Scientific Takeaway:</strong>{' '}
              {activeModule.clubExperiment.takeaway}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
