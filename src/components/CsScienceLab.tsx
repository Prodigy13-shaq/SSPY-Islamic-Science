import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  Code2,
  Copy,
  Cpu,
  FlaskConical,
  Orbit,
  Radio,
  Sparkles,
  Terminal,
  Waves,
  Activity,
} from 'lucide-react';
import { CS_SCIENCE_MODULES, CsScienceModule } from '../data/csScienceData';

function OrbitalSimulatorWidget() {
  const [radiusAu, setRadiusAu] = useState(1.0);
  const [starMass, setStarMass] = useState(1.0);

  const stats = useMemo(() => {
    const G = 6.6743e-11;
    const M = starMass * 1.9885e30;
    const r = radiusAu * 1.496e11;
    const vOrbit = Math.sqrt((G * M) / r) / 1000;
    const vEscape = Math.sqrt((2 * G * M) / r) / 1000;
    const periodYrs = Math.sqrt(Math.pow(radiusAu, 3) / starMass);
    return {
      vOrbit: vOrbit.toFixed(2),
      vEscape: vEscape.toFixed(2),
      periodYrs: periodYrs.toFixed(2),
    };
  }, [radiusAu, starMass]);

  const animDuration = Math.max(1.8, Math.min(18, Number(stats.periodYrs) * 4.5));
  const visualOrbitR = Math.min(72, 24 + radiusAu * 18);

  return (
    <div className="rounded-2xl bg-[#121826] p-5 ring-1 ring-[#6C63FF]/35">
      <div className="mb-4 flex items-center justify-between">
        <span className="font-mono-tech flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#2EC4B6]">
          <Orbit className="h-4 w-4" /> Live Orbital Physics Simulator
        </span>
        <span className="font-mono-tech rounded-full bg-[#6C63FF]/20 px-2.5 py-0.5 text-[10px] font-semibold text-[#6C63FF]">
          INTERACTIVE LAB
        </span>
      </div>

      <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-12">
        {/* Animated SVG Orbit */}
        <div className="flex items-center justify-center md:col-span-5">
          <div className="relative flex h-44 w-44 items-center justify-center rounded-2xl bg-[#1A2234]/70 ring-1 ring-white/10">
            <svg viewBox="0 0 180 180" className="h-full w-full">
              <circle
                cx="90"
                cy="90"
                r={visualOrbitR}
                fill="none"
                stroke="#6C63FF"
                strokeOpacity="0.45"
                strokeDasharray="4 4"
                strokeWidth="1.5"
              />
              {/* Star */}
              <circle
                cx="90"
                cy="90"
                r={Math.min(18, 9 + starMass * 3.5)}
                fill="#FDB813"
              />
              <circle
                cx="90"
                cy="90"
                r={Math.min(24, 13 + starMass * 4)}
                fill="#FDB813"
                opacity="0.2"
              />
              {/* Orbiting Planet */}
              <g>
                <animateTransform
                  attributeName="transform"
                  type="rotate"
                  from="0 90 90"
                  to="360 90 90"
                  dur={`${animDuration}s`}
                  repeatCount="indefinite"
                />
                <circle cx={90 + visualOrbitR} cy="90" r="6" fill="#2EC4B6" />
                <circle
                  cx={90 + visualOrbitR}
                  cy="90"
                  r="10"
                  fill="#2EC4B6"
                  opacity="0.25"
                />
              </g>
            </svg>
          </div>
        </div>

        {/* Sliders & Live Telemetry */}
        <div className="space-y-4 md:col-span-7">
          <div>
            <div className="mb-1 flex justify-between text-xs">
              <span className="text-slate-300">Orbital Distance (r)</span>
              <span className="font-mono-tech font-bold text-[#2EC4B6]">
                {radiusAu.toFixed(2)} AU
              </span>
            </div>
            <input
              type="range"
              min="0.3"
              max="2.6"
              step="0.05"
              value={radiusAu}
              onChange={(e) => setRadiusAu(parseFloat(e.target.value))}
              className="w-full accent-[#6C63FF] cursor-pointer"
            />
          </div>

          <div>
            <div className="mb-1 flex justify-between text-xs">
              <span className="text-slate-300">Host Star Mass (M)</span>
              <span className="font-mono-tech font-bold text-[#6C63FF]">
                {starMass.toFixed(2)} M☉
              </span>
            </div>
            <input
              type="range"
              min="0.4"
              max="3.0"
              step="0.1"
              value={starMass}
              onChange={(e) => setStarMass(parseFloat(e.target.value))}
              className="w-full accent-[#2EC4B6] cursor-pointer"
            />
          </div>

          <div className="grid grid-cols-3 gap-2">
            <div className="rounded-xl bg-[#1A2234] p-2.5 ring-1 ring-white/10">
              <div className="font-mono-tech text-[10px] text-slate-400">ORBIT SPEED</div>
              <div className="font-mono-tech mt-0.5 text-sm font-bold text-[#F8FAFC]">
                {stats.vOrbit} <span className="text-[10px] text-[#2EC4B6]">km/s</span>
              </div>
            </div>
            <div className="rounded-xl bg-[#1A2234] p-2.5 ring-1 ring-white/10">
              <div className="font-mono-tech text-[10px] text-slate-400">ESCAPE VEL</div>
              <div className="font-mono-tech mt-0.5 text-sm font-bold text-[#F8FAFC]">
                {stats.vEscape} <span className="text-[10px] text-[#6C63FF]">km/s</span>
              </div>
            </div>
            <div className="rounded-xl bg-[#1A2234] p-2.5 ring-1 ring-white/10">
              <div className="font-mono-tech text-[10px] text-slate-400">PERIOD (T)</div>
              <div className="font-mono-tech mt-0.5 text-sm font-bold text-[#F8FAFC]">
                {stats.periodYrs} <span className="text-[10px] text-slate-400">yrs</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function BinaryTelemetryWidget() {
  const [message, setMessage] = useState('SSPY SPACE 01');

  const frames = useMemo(() => {
    return message
      .slice(0, 16)
      .split('')
      .map((ch) => {
        const bits = ch.charCodeAt(0).toString(2).padStart(8, '0');
        const ones = bits.split('').filter((b) => b === '1').length;
        const parity = ones % 2 === 0 ? '0' : '1';
        return { ch, bits, parity };
      });
  }, [message]);

  return (
    <div className="rounded-2xl bg-[#121826] p-5 ring-1 ring-[#6C63FF]/35">
      <div className="mb-3 flex items-center justify-between">
        <span className="font-mono-tech flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#2EC4B6]">
          <Radio className="h-4 w-4" /> Deep-Space Packet Encoder (8-Bit + Parity)
        </span>
        <span className="font-mono-tech text-[10px] text-slate-400">
          {frames.length * 9} TOTAL BITS
        </span>
      </div>

      <input
        type="text"
        maxLength={16}
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Type spacecraft message (max 16 chars)..."
        className="font-mono-tech mb-4 w-full rounded-xl bg-[#1A2234] px-3.5 py-2 text-xs text-[#F8FAFC] ring-1 ring-white/15 focus:outline-none focus:ring-[#6C63FF]"
      />

      <div className="flex flex-wrap gap-2">
        {frames.map((f, idx) => (
          <div
            key={idx}
            className="rounded-xl bg-[#1A2234] px-2.5 py-2 text-center ring-1 ring-white/10"
          >
            <div className="font-display text-xs font-bold text-[#F8FAFC]">
              {f.ch === ' ' ? '␣' : f.ch}
            </div>
            <div className="font-mono-tech mt-1 text-[10px] tracking-wider text-slate-300">
              {f.bits}
              <span className="ml-0.5 font-bold text-[#2EC4B6]">|{f.parity}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function RedshiftSimulatorWidget() {
  const [z, setZ] = useState(0.15);
  const restNm = 656.28;
  const obsNm = restNm * (1 + z);
  const beta = (Math.pow(1 + z, 2) - 1) / (Math.pow(1 + z, 2) + 1);
  const velocityKms = beta * 299792.458;
  const markerPct = Math.min(96, Math.max(4, ((obsNm - 380) / (1800 - 380)) * 100));

  return (
    <div className="rounded-2xl bg-[#121826] p-5 ring-1 ring-[#6C63FF]/35">
      <div className="mb-3 flex items-center justify-between">
        <span className="font-mono-tech flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#2EC4B6]">
          <Waves className="h-4 w-4" /> Hydrogen-Alpha Redshift Spectrum
        </span>
        <span className="font-mono-tech text-xs font-bold text-[#6C63FF]">
          z = {z.toFixed(2)}
        </span>
      </div>

      {/* Visible to Near-Infrared Spectrum Bar */}
      <div className="relative mb-4 h-12 overflow-hidden rounded-xl ring-1 ring-white/15">
        <div
          className="h-full w-full"
          style={{
            background:
              'linear-gradient(90deg, #4f46e5 0%, #2563eb 10%, #06b6d4 16%, #22c55e 22%, #eab308 27%, #ef4444 33%, #7f1d1d 45%, #1e1b4b 100%)',
          }}
        />
        {/* Rest line */}
        <div
          style={{ left: `${((restNm - 380) / (1800 - 380)) * 100}%` }}
          className="absolute bottom-0 top-0 w-0.5 bg-white/50"
          title="Rest H-alpha (656.3 nm)"
        />
        {/* Shifted observed line */}
        <div
          style={{ left: `${markerPct}%` }}
          className="absolute bottom-0 top-0 w-1 bg-[#2EC4B6] shadow-[0_0_12px_#2EC4B6] transition-all duration-150"
        />
        <div className="font-mono-tech absolute bottom-1 left-2 text-[9px] text-white/80">
          VISIBLE (380–700 nm)
        </div>
        <div className="font-mono-tech absolute bottom-1 right-2 text-[9px] text-slate-300">
          JWST INFRARED (700–1800 nm)
        </div>
      </div>

      <input
        type="range"
        min="0"
        max="1.7"
        step="0.02"
        value={z}
        onChange={(e) => setZ(parseFloat(e.target.value))}
        className="mb-3 w-full accent-[#6C63FF] cursor-pointer"
      />

      <div className="grid grid-cols-3 gap-2 text-xs">
        <div className="rounded-xl bg-[#1A2234] p-2.5 ring-1 ring-white/10">
          <div className="font-mono-tech text-[10px] text-slate-400">OBSERVED λ</div>
          <div className="font-mono-tech mt-0.5 font-bold text-[#F8FAFC]">
            {obsNm.toFixed(1)} nm
          </div>
        </div>
        <div className="rounded-xl bg-[#1A2234] p-2.5 ring-1 ring-white/10">
          <div className="font-mono-tech text-[10px] text-slate-400">RECESSION</div>
          <div className="font-mono-tech mt-0.5 font-bold text-[#2EC4B6]">
            {Math.round(velocityKms).toLocaleString()} km/s
          </div>
        </div>
        <div className="rounded-xl bg-[#1A2234] p-2.5 ring-1 ring-white/10">
          <div className="font-mono-tech text-[10px] text-slate-400">BAND</div>
          <div className="font-mono-tech mt-0.5 font-bold text-[#6C63FF]">
            {obsNm > 700 ? 'Near-IR' : 'Visible Red'}
          </div>
        </div>
      </div>
    </div>
  );
}

function ExoplanetTransitWidget() {
  const [planetSize, setPlanetSize] = useState(8.5); // in Earth radii
  const [noise, setNoise] = useState(0.12);

  const depthPct = Math.pow(planetSize / 109.1, 2) * 100;

  const polylinePoints = useMemo(() => {
    const pts: string[] = [];
    for (let i = 0; i <= 60; i++) {
      const x = (i / 60) * 320;
      const inTransit = i >= 22 && i <= 38;
      const drop = inTransit ? Math.min(48, depthPct * 26) : 0;
      const jitter = Math.sin(i * 19.7) * noise * 18;
      const y = 26 + drop + jitter;
      pts.push(`${x.toFixed(1)},${Math.max(8, Math.min(88, y)).toFixed(1)}`);
    }
    return pts.join(' ');
  }, [depthPct, noise]);

  return (
    <div className="rounded-2xl bg-[#121826] p-5 ring-1 ring-[#6C63FF]/35">
      <div className="mb-3 flex items-center justify-between">
        <span className="font-mono-tech flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#2EC4B6]">
          <Activity className="h-4 w-4" /> Exoplanet Transit Light-Curve Sensor
        </span>
        <span className="font-mono-tech text-xs font-bold text-[#6C63FF]">
          ΔF = -{depthPct.toFixed(3)}%
        </span>
      </div>

      <div className="mb-4 overflow-hidden rounded-xl bg-[#1A2234] p-3 ring-1 ring-white/10">
        <svg viewBox="0 0 320 96" className="h-24 w-full">
          <line x1="0" y1="26" x2="320" y2="26" stroke="#ffffff" strokeOpacity="0.1" strokeDasharray="3 3" />
          <polyline
            fill="none"
            stroke="#2EC4B6"
            strokeWidth="2.2"
            points={polylinePoints}
          />
        </svg>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <div className="mb-1 flex justify-between text-xs">
            <span className="text-slate-300">Planet Radius</span>
            <span className="font-mono-tech font-bold text-[#2EC4B6]">
              {planetSize.toFixed(1)} R⊕
            </span>
          </div>
          <input
            type="range"
            min="1.0"
            max="14.0"
            step="0.5"
            value={planetSize}
            onChange={(e) => setPlanetSize(parseFloat(e.target.value))}
            className="w-full accent-[#6C63FF] cursor-pointer"
          />
        </div>
        <div>
          <div className="mb-1 flex justify-between text-xs">
            <span className="text-slate-300">Telescope Noise</span>
            <span className="font-mono-tech font-bold text-[#6C63FF]">
              {(noise * 100).toFixed(0)}%
            </span>
          </div>
          <input
            type="range"
            min="0.02"
            max="0.5"
            step="0.02"
            value={noise}
            onChange={(e) => setNoise(parseFloat(e.target.value))}
            className="w-full accent-[#2EC4B6] cursor-pointer"
          />
        </div>
      </div>
    </div>
  );
}

export function CsScienceLab() {
  const [active, setActive] = useState<CsScienceModule>(CS_SCIENCE_MODULES[0]);
  const [copied, setCopied] = useState(false);

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(active.codeSnippet);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore
    }
  };

  return (
    <section className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
      {/* Header Banner */}
      <div className="mb-6 rounded-2xl glass-card p-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div>
            <span className="font-mono-tech inline-flex items-center gap-1.5 rounded-full bg-[#6C63FF]/20 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#6C63FF] ring-1 ring-[#6C63FF]/35">
              <Cpu className="h-3.5 w-3.5" /> Science Experiments &amp; Computer Science Docs
            </span>
            <h1 className="font-display mt-2 text-2xl font-bold text-[#F8FAFC] sm:text-3xl">
              Computational Space Science Lab
            </h1>
            <p className="mt-1 max-w-2xl text-sm text-slate-300">
              Interactive simulations, Python code documentation, and Quranic reflections showing how computer science powers modern astronomy and space missions.
            </p>
          </div>
          <div className="flex items-center gap-2 rounded-xl bg-[#121826] px-4 py-3 ring-1 ring-white/10">
            <Terminal className="h-5 w-5 text-[#2EC4B6]" />
            <div>
              <div className="font-mono-tech text-[10px] uppercase text-slate-400">Interactive Labs</div>
              <div className="font-display text-sm font-bold text-[#F8FAFC]">4 Live Simulators + Python</div>
            </div>
          </div>
        </div>
      </div>

      {/* Docs Split Layout: Sidebar TOC + Main Content */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Sticky Docs Sidebar */}
        <aside className="space-y-2 lg:col-span-4">
          <div className="font-mono-tech px-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            Documentation Modules
          </div>
          {CS_SCIENCE_MODULES.map((mod) => {
            const isSelected = mod.id === active.id;
            return (
              <button
                key={mod.id}
                onClick={() => setActive(mod)}
                className={`w-full rounded-2xl p-4 text-left transition-all cursor-pointer ring-1 ${
                  isSelected
                    ? 'bg-[#1A2234] ring-[#6C63FF] shadow-[0_0_24px_rgba(108,99,255,0.18)]'
                    : 'bg-[#1A2234]/55 ring-white/10 hover:bg-[#1A2234]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-tech text-[10px] font-semibold uppercase tracking-wider text-[#2EC4B6]">
                    {mod.badge}
                  </span>
                  <span className="font-mono-tech rounded-md bg-[#121826] px-2 py-0.5 text-[10px] text-slate-300">
                    {mod.discipline}
                  </span>
                </div>
                <h3 className="font-display mt-1.5 text-base font-bold text-[#F8FAFC]">
                  {mod.title}
                </h3>
                <p className="mt-1 line-clamp-2 text-xs text-slate-400">{mod.subtitle}</p>
              </button>
            );
          })}
        </aside>

        {/* Documentation Article & Interactive Simulator */}
        <motion.div
          key={active.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="space-y-5 lg:col-span-8"
        >
          {/* Quranic Reflection Card */}
          <div className="rounded-2xl bg-gradient-to-br from-[#1A2234] via-[#192338] to-[#13222F] p-6 ring-1 ring-[#2EC4B6]/35">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono-tech inline-flex items-center gap-1.5 text-xs font-semibold text-[#2EC4B6]">
                <Sparkles className="h-4 w-4" />
                Surah {active.surahName} ({active.ayahRef})
              </span>
              <span className="font-mono-tech rounded-full bg-[#6C63FF]/20 px-2.5 py-0.5 text-[10px] font-semibold text-[#6C63FF]">
                QURAN &amp; COMPUTATION
              </span>
            </div>

            <p dir="rtl" className="font-arabic mt-3 text-right text-2xl text-[#F8FAFC] sm:text-3xl">
              {active.arabicText}
            </p>
            <p className="mt-3 border-l-2 border-[#6C63FF] pl-4 text-sm italic text-slate-200">
              &ldquo;{active.englishTranslation}&rdquo;
            </p>
            <p className="mt-3 rounded-xl bg-[#121826]/75 p-3 text-xs leading-relaxed text-slate-300">
              <strong className="text-[#2EC4B6]">Explanation:</strong> {active.explanation}
            </p>
          </div>

          {/* Interactive Live Simulator */}
          {active.id === 'orbital-sim' && <OrbitalSimulatorWidget />}
          {active.id === 'binary-telemetry' && <BinaryTelemetryWidget />}
          {active.id === 'redshift-spec' && <RedshiftSimulatorWidget />}
          {active.id === 'exoplanet-ai' && <ExoplanetTransitWidget />}

          {/* Experiment Prompt */}
          <div className="flex items-start gap-3 rounded-2xl bg-[#2EC4B6]/10 p-4 ring-1 ring-[#2EC4B6]/30">
            <FlaskConical className="mt-0.5 h-5 w-5 shrink-0 text-[#2EC4B6]" />
            <div className="text-xs leading-relaxed text-slate-200">
              <strong className="text-[#2EC4B6]">Try This Experiment:</strong>{' '}
              {active.experimentPrompt}
            </div>
          </div>

          {/* Documentation Reading Sections */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {active.docSections.map((sec, idx) => (
              <div
                key={idx}
                className="rounded-2xl glass-card p-5"
              >
                <h3 className="font-display text-base font-bold text-[#F8FAFC]">
                  {sec.heading}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-300 sm:text-sm">
                  {sec.body}
                </p>
              </div>
            ))}
          </div>

          {/* Code Documentation Block */}
          <div className="overflow-hidden rounded-2xl bg-[#0D121F] ring-1 ring-white/10">
            <div className="flex items-center justify-between border-b border-white/10 bg-[#1A2234]/80 px-4 py-2.5">
              <div className="font-mono-tech flex items-center gap-2 text-xs text-slate-300">
                <Code2 className="h-4 w-4 text-[#6C63FF]" />
                <span>{active.codeTitle}</span>
                <span className="rounded bg-[#6C63FF]/20 px-1.5 py-0.5 text-[10px] uppercase text-[#6C63FF]">
                  {active.codeLanguage}
                </span>
              </div>
              <button
                onClick={handleCopyCode}
                className="inline-flex items-center gap-1 rounded-lg bg-[#121826] px-2.5 py-1 text-[11px] font-medium text-slate-200 ring-1 ring-white/10 hover:ring-[#2EC4B6] cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="h-3 w-3 text-[#2EC4B6]" /> Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" /> Copy Code
                  </>
                )}
              </button>
            </div>
            <pre className="font-mono-tech overflow-x-auto p-4 text-xs leading-relaxed text-slate-200">
              <code>{active.codeSnippet}</code>
            </pre>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
