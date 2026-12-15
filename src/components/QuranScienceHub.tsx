import { useEffect, useMemo, useState } from 'react';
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
    <section className="mx-auto max-w-7xl px-4 py-6 sm:px-6 animate-fade-up">
      {/* Section Header + Progress Tracker */}
      <div className="mb-6 rounded-2xl bg-[#2B2B2B]/90 p-6 ring-1 ring-white/10">
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
          <div>
            <span className="font-mono-tech inline-flex items-center gap-1.5 rounded-full bg-[#25D162]/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#25D162]">
              <BookOpen className="h-3.5 w-3.5" /> Tadabbur &amp; Empirical Astrophysics
            </span>
            <h1 className="font-display mt-2 text-2xl font-bold text-white sm:text-3xl">
              Quran &amp; Modern Space Science
            </h1>
            <p className="mt-1 max-w-2xl text-sm text-neutral-300">
              Connecting verified Quranic Ayat with observational proof, physics laws, and hands-on experiments for SSPY Islamic Science Youth.
            </p>
          </div>

          {/* Club Lab Progress Card */}
          <div className="min-w-[240px] rounded-xl bg-[#1D1D1D] p-4 ring-1 ring-white/10">
            <div className="flex items-center justify-between text-xs">
              <span className="font-mono-tech uppercase tracking-wider text-neutral-400">
                Club Lab Progress
              </span>
              <span className="font-mono-tech font-bold text-[#25D162]">
                {completedLabs.length}/{QURAN_SCIENCE_MODULES.length} ({progressPct}%)
              </span>
            </div>
            <div className="mt-2 h-2 overflow-hidden rounded-full bg-[#2B2B2B]">
              <div
                className="h-full rounded-full bg-[#25D162] transition-all duration-500"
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
                    ? 'bg-[#25D162] text-[#1D1D1D] font-semibold shadow-[0_0_14px_rgba(37,209,98,0.25)]'
                    : 'bg-[#1D1D1D] text-neutral-300 hover:text-white ring-1 ring-white/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-neutral-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Surah, law, or lab..."
              className="w-full rounded-xl bg-[#1D1D1D] py-1.5 pl-9 pr-3 text-xs text-white placeholder-neutral-500 ring-1 ring-white/10 focus:outline-none focus:ring-[#25D162]"
            />
          </div>
        </div>
      </div>

      {/* Main Split Layout */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left Topic Selector List */}
        <div className="space-y-2.5 lg:col-span-4">
          {filteredModules.length === 0 ? (
            <div className="rounded-2xl bg-[#2B2B2B] p-6 text-center text-xs text-neutral-400 ring-1 ring-white/10">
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
                      ? 'bg-[#2B2B2B] ring-[#25D162] shadow-[0_0_24px_rgba(37,209,98,0.12)]'
                      : 'bg-[#2B2B2B]/60 ring-white/10 hover:bg-[#2B2B2B]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-tech text-[10px] font-semibold uppercase tracking-wider text-[#25D162]">
                      {mod.category}
                    </span>
                    <div className="flex items-center gap-1.5">
                      {modDone && (
                        <CheckCircle2 className="h-3.5 w-3.5 text-[#25D162]" />
                      )}
                      <span className="font-mono-tech rounded-md bg-[#1D1D1D] px-2 py-0.5 text-[10px] text-neutral-300">
                        {mod.surahName} {mod.ayahRef}
                      </span>
                    </div>
                  </div>
                  <h3 className="font-display mt-1.5 text-base font-bold text-white">
                    {mod.title}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs text-neutral-400">
                    {mod.modernDiscovery.milestone} · Lab: {mod.clubExperiment.title}
                  </p>
                </button>
              );
            })
          )}
        </div>

        {/* Right Detailed Module View */}
        <div className="space-y-5 lg:col-span-8">
          {/* 1. Quranic Ayah Card */}
          <div className="rounded-2xl bg-gradient-to-br from-[#2B2B2B] via-[#262E29] to-[#1F2722] p-6 ring-1 ring-[#25D162]/35">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono-tech inline-flex items-center gap-1.5 text-xs font-semibold text-[#25D162]">
                <Sparkles className="h-4 w-4" />
                Surah {activeModule.surahName} ({activeModule.ayahRef})
              </span>

              <div className="flex items-center gap-2">
                {liveAyah && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#25D162]/15 px-2.5 py-0.5 text-[11px] font-medium text-[#25D162]">
                    <CheckCircle2 className="h-3 w-3" /> Verified via AlQuran Cloud
                  </span>
                )}
                <button
                  onClick={handleCopyAyah}
                  className="inline-flex items-center gap-1 rounded-lg bg-[#1D1D1D]/80 px-2.5 py-1 text-[11px] font-medium text-neutral-200 ring-1 ring-white/10 hover:ring-[#25D162] cursor-pointer"
                >
                  {copiedId === activeModule.id ? (
                    <>
                      <Check className="h-3 w-3 text-[#25D162]" /> Copied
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
              className="font-arabic mt-4 text-right text-2xl leading-loose text-white sm:text-3xl"
            >
              {arabicText}
            </p>

            <p className="mt-4 border-l-2 border-[#25D162] pl-4 text-sm italic leading-relaxed text-neutral-200 sm:text-base">
              &ldquo;{englishText}&rdquo;
            </p>

            <p className="mt-4 rounded-xl bg-[#1D1D1D]/75 p-3 text-xs leading-relaxed text-neutral-300">
              <strong className="text-[#25D162]">Scholarly Tadabbur Note:</strong>{' '}
              {activeModule.tadabburNote}
            </p>
          </div>

          {/* 2. Modern Discovery + Theory Grid */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="rounded-2xl bg-[#2B2B2B] p-5 ring-1 ring-white/10 transition-colors hover:ring-white/20">
              <div className="font-mono-tech mb-3 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-[#25D162]">
                <Microscope className="h-4 w-4" /> Modern Discovery &amp; Proof
              </div>
              <h3 className="font-display text-lg font-bold text-white">
                {activeModule.modernDiscovery.milestone}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-neutral-300 sm:text-sm">
                {activeModule.modernDiscovery.evidence}
              </p>
              <div className="mt-4 rounded-xl bg-[#1D1D1D] p-2.5 text-[11px] text-neutral-400">
                <strong className="text-neutral-200">Key Observers:</strong>{' '}
                {activeModule.modernDiscovery.yearOrObserver}
              </div>
            </div>

            <div className="rounded-2xl bg-[#2B2B2B] p-5 ring-1 ring-white/10 transition-colors hover:ring-white/20">
              <div className="font-mono-tech mb-3 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-[#25D162]">
                <Atom className="h-4 w-4" /> Theory &amp; Justification
              </div>
              <h3 className="font-display text-lg font-bold text-white">
                {activeModule.theoryJustification.concept}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-neutral-300 sm:text-sm">
                {activeModule.theoryJustification.explanation}
              </p>
              <div className="font-mono-tech mt-4 rounded-xl bg-[#1D1D1D] p-2.5 text-xs text-[#25D162]">
                {activeModule.theoryJustification.keyEquationOrLaw}
              </div>
            </div>
          </div>

          {/* 3. Hands-On SSPY Club Experiment */}
          <div className="rounded-2xl bg-[#2B2B2B] p-6 ring-1 ring-white/10">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="font-mono-tech flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-[#25D162]">
                <FlaskConical className="h-4 w-4" /> SSPY Club Hands-On Experiment
              </div>
              <div className="flex items-center gap-2">
                <span className="font-mono-tech rounded-full bg-[#1D1D1D] px-3 py-1 text-[11px] text-neutral-300">
                  {activeModule.clubExperiment.duration}
                </span>
                <button
                  onClick={() => toggleLabComplete(activeModule.id)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition-all cursor-pointer ${
                    isLabDone
                      ? 'bg-[#25D162] text-[#1D1D1D]'
                      : 'bg-[#1D1D1D] text-neutral-200 ring-1 ring-white/15 hover:ring-[#25D162]'
                  }`}
                >
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  {isLabDone ? 'Completed at Club' : 'Mark Lab Completed'}
                </button>
              </div>
            </div>

            <h3 className="font-display mt-2 text-xl font-bold text-white">
              {activeModule.clubExperiment.title}
            </h3>

            <div className="mt-4 grid grid-cols-1 gap-5 md:grid-cols-12">
              <div className="rounded-xl bg-[#1D1D1D] p-4 md:col-span-4">
                <h4 className="font-mono-tech mb-2 text-[10px] font-semibold uppercase tracking-wider text-neutral-400">
                  Materials Needed
                </h4>
                <ul className="space-y-1.5 text-xs text-neutral-200">
                  {activeModule.clubExperiment.materials.map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#25D162]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="md:col-span-8">
                <h4 className="font-mono-tech mb-2 text-[10px] font-semibold uppercase tracking-wider text-neutral-400">
                  Step-by-Step Procedure
                </h4>
                <ol className="space-y-2 text-xs text-neutral-200 sm:text-sm">
                  {activeModule.clubExperiment.steps.map((step, i) => (
                    <li key={i} className="flex gap-3">
                      <span className="font-mono-tech flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#25D162]/20 text-[11px] font-bold text-[#25D162]">
                        {i + 1}
                      </span>
                      <span className="leading-relaxed">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            <div className="mt-4 rounded-xl bg-[#25D162]/10 p-3.5 text-xs leading-relaxed text-neutral-100 ring-1 ring-[#25D162]/30">
              <strong className="text-[#25D162]">Scientific Takeaway:</strong>{' '}
              {activeModule.clubExperiment.takeaway}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
