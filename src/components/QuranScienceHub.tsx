import { useEffect, useState } from 'react';
import {
  Atom,
  BookOpen,
  CheckCircle2,
  FlaskConical,
  Microscope,
  Sparkles,
} from 'lucide-react';
import { QURAN_SCIENCE_MODULES, QuranScienceModule } from '../data/quranScienceData';
import { fetchVerifiedAyah, QuranAyahResponse } from '../services/spaceApis';

export function QuranScienceHub() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeModule, setActiveModule] = useState<QuranScienceModule>(
    QURAN_SCIENCE_MODULES[0]
  );
  const [verifiedAyahMap, setVerifiedAyahMap] = useState<
    Record<string, QuranAyahResponse>
  >({});

  const categories = [
    'All',
    ...Array.from(new Set(QURAN_SCIENCE_MODULES.map((m) => m.category))),
  ];

  const filteredModules =
    selectedCategory === 'All'
      ? QURAN_SCIENCE_MODULES
      : QURAN_SCIENCE_MODULES.filter((m) => m.category === selectedCategory);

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

  const liveAyah = verifiedAyahMap[activeModule.id];
  const arabicText = liveAyah?.arabic ?? activeModule.arabicTextFallback;
  const englishText = liveAyah?.english ?? activeModule.englishTranslationFallback;

  return (
    <section className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
      {/* Section Header */}
      <div className="mb-6 flex flex-col justify-between gap-4 rounded-2xl bg-[#2B2B2B] p-6 ring-1 ring-white/10 md:flex-row md:items-center">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#25D162]/15 px-3 py-1 text-xs font-semibold text-[#25D162]">
            <BookOpen className="h-3.5 w-3.5" /> Tadabbur &amp; Empirical Astrophysics
          </span>
          <h1 className="font-display mt-2 text-2xl font-bold text-white sm:text-3xl">
            Quran &amp; Modern Space Science
          </h1>
          <p className="mt-1 max-w-2xl text-sm text-neutral-300">
            Connecting verified Quranic Ayat with modern observational proof, physics theory, and hands-on experiments for SSPY Islamic Science Youth meetings.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap gap-1.5">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-xl px-3 py-1.5 text-xs font-medium transition-all cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-[#25D162] text-[#1D1D1D] font-semibold'
                  : 'bg-[#1D1D1D] text-neutral-300 hover:text-white ring-1 ring-white/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Main Split Layout */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left Topic Selector List */}
        <div className="space-y-2.5 lg:col-span-4">
          {filteredModules.map((mod) => {
            const isSelected = activeModule.id === mod.id;
            return (
              <button
                key={mod.id}
                onClick={() => setActiveModule(mod)}
                className={`w-full rounded-2xl p-4 text-left transition-all cursor-pointer ring-1 ${
                  isSelected
                    ? 'bg-[#2B2B2B] ring-[#25D162] shadow-lg shadow-[#25D162]/10'
                    : 'bg-[#2B2B2B]/60 ring-white/10 hover:bg-[#2B2B2B]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#25D162]">
                    {mod.category}
                  </span>
                  <span className="rounded-md bg-[#1D1D1D] px-2 py-0.5 text-[11px] font-mono text-neutral-300">
                    {mod.surahName} {mod.ayahRef}
                  </span>
                </div>
                <h3 className="font-display mt-1.5 text-base font-bold text-white">
                  {mod.title}
                </h3>
                <p className="mt-1 line-clamp-2 text-xs text-neutral-400">
                  {mod.modernDiscovery.milestone} · Lab: {mod.clubExperiment.title}
                </p>
              </button>
            );
          })}
        </div>

        {/* Right Detailed Module View */}
        <div className="space-y-5 lg:col-span-8">
          {/* 1. Quranic Ayah Card */}
          <div className="rounded-2xl bg-gradient-to-br from-[#2B2B2B] to-[#212924] p-6 ring-1 ring-[#25D162]/30">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#25D162]">
                <Sparkles className="h-4 w-4" />
                Surah {activeModule.surahName} ({activeModule.ayahRef})
              </span>
              {liveAyah && (
                <span className="inline-flex items-center gap-1 rounded-full bg-[#25D162]/15 px-2.5 py-0.5 text-[11px] font-medium text-[#25D162]">
                  <CheckCircle2 className="h-3 w-3" /> Verified via AlQuran Cloud
                </span>
              )}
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

            <p className="mt-4 rounded-xl bg-[#1D1D1D]/70 p-3 text-xs leading-relaxed text-neutral-300">
              <strong className="text-[#25D162]">Scholarly Tadabbur Note:</strong>{' '}
              {activeModule.tadabburNote}
            </p>
          </div>

          {/* 2. Modern Discovery + Theory Grid */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {/* Proof / Discovery */}
            <div className="rounded-2xl bg-[#2B2B2B] p-5 ring-1 ring-white/10">
              <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#25D162]">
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

            {/* Theory & Justification */}
            <div className="rounded-2xl bg-[#2B2B2B] p-5 ring-1 ring-white/10">
              <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#25D162]">
                <Atom className="h-4 w-4" /> Theory &amp; Justification
              </div>
              <h3 className="font-display text-lg font-bold text-white">
                {activeModule.theoryJustification.concept}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-neutral-300 sm:text-sm">
                {activeModule.theoryJustification.explanation}
              </p>
              <div className="mt-4 rounded-xl bg-[#1D1D1D] p-2.5 font-mono text-xs text-[#25D162]">
                {activeModule.theoryJustification.keyEquationOrLaw}
              </div>
            </div>
          </div>

          {/* 3. Hands-On SSPY Club Experiment */}
          <div className="rounded-2xl bg-[#2B2B2B] p-6 ring-1 ring-white/10">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#25D162]">
                <FlaskConical className="h-4 w-4" /> SSPY Club Hands-On Experiment
              </div>
              <span className="rounded-full bg-[#1D1D1D] px-3 py-1 text-xs font-medium text-neutral-300">
                Duration: {activeModule.clubExperiment.duration}
              </span>
            </div>

            <h3 className="font-display mt-2 text-xl font-bold text-white">
              {activeModule.clubExperiment.title}
            </h3>

            <div className="mt-4 grid grid-cols-1 gap-5 md:grid-cols-12">
              <div className="rounded-xl bg-[#1D1D1D] p-4 md:col-span-4">
                <h4 className="mb-2 text-xs font-semibold uppercase tracking-wider text-neutral-400">
                  Materials Needed
                </h4>
                <ul className="space-y-1.5 text-xs text-neutral-200">
                  {activeModule.clubExperiment.materials.map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#25D162]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="md:col-span-8">
                <h4 className="mb-2 text-xs font-semibold uppercase tracking-wider text-neutral-400">
                  Step-by-Step Procedure
                </h4>
                <ol className="space-y-2 text-xs text-neutral-200 sm:text-sm">
                  {activeModule.clubExperiment.steps.map((step, i) => (
                    <li key={i} className="flex gap-3">
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#25D162]/20 text-[11px] font-bold text-[#25D162]">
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
