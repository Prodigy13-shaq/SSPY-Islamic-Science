export interface QuranScienceModule {
  id: string;
  title: string;
  category: string;
  surahName: string;
  surahNumber: number;
  ayahNumber: number;
  ayahRef: string; // e.g., "51:47"
  arabicTextFallback: string;
  englishTranslationFallback: string;
  tadabburNote: string;
  modernDiscovery: {
    milestone: string;
    evidence: string;
    yearOrObserver: string;
  };
  theoryJustification: {
    concept: string;
    explanation: string;
    keyEquationOrLaw: string;
  };
  clubExperiment: {
    title: string;
    duration: string;
    materials: string[];
    steps: string[];
    takeaway: string;
  };
}

export const QURAN_SCIENCE_MODULES: QuranScienceModule[] = [
  {
    id: 'cosmic-expansion',
    title: 'The Expanding Universe',
    category: 'Cosmology',
    surahName: 'Adh-Dhariyat',
    surahNumber: 51,
    ayahNumber: 47,
    ayahRef: '51:47',
    arabicTextFallback: 'وَالسَّمَاءَ بَنَيْنَاهَا بِأَيْدٍ وَإِنَّا لَمُوسِعُونَ',
    englishTranslationFallback:
      'And the heaven We constructed with strength, and indeed, We are [its] expander.',
    tadabburNote:
      'Classical scholars noted the vastness of the heavens; modern tadabbur reflects on the participle "musi‘un" (continuously expanding) alongside relativistic cosmology.',
    modernDiscovery: {
      milestone: 'Galactic Redshift & Hubble-Lemaître Law',
      evidence:
        'Spectroscopic measurements show light from distant galaxies is stretched toward longer (redder) wavelengths, proving space itself is expanding.',
      yearOrObserver: 'Edwin Hubble & Georges Lemaître (1927–1929); JWST deep-field observations',
    },
    theoryJustification: {
      concept: 'Metric Expansion of Spacetime',
      explanation:
        'Galaxies are not merely flying through static space; the fabric of spacetime between galaxy clusters is stretching. Further galaxies recede faster in proportion to their distance.',
      keyEquationOrLaw: 'v = H₀ × d  (Hubble’s Law)',
    },
    clubExperiment: {
      title: 'Balloon Spacetime Expansion Lab',
      duration: '15 mins',
      materials: [
        '1 round latex balloon',
        'Permanent marker',
        'Flexible measuring tape or string + ruler',
      ],
      steps: [
        'Slightly inflate the balloon (do not tie it) and draw 6–8 dots ("galaxies") scattered across the surface.',
        'Measure the distance from one reference dot (Milky Way) to 3 nearby and 3 far dots.',
        'Inflate the balloon to twice its size and re-measure every distance.',
        'Compare how much the far dots moved versus the near dots.',
      ],
      takeaway:
        'Notice that dots farther apart separated faster — demonstrating Hubble’s Law without any dot "moving" across the rubber surface itself.',
    },
  },
  {
    id: 'orbital-mechanics',
    title: 'Precision Orbits & Cosmic Swimming',
    category: 'Astrophysics',
    surahName: 'Al-Anbiya',
    surahNumber: 21,
    ayahNumber: 33,
    ayahRef: '21:33',
    arabicTextFallback:
      'وَهُوَ الَّذِي خَلَقَ اللَّيْلَ وَالنَّهَارَ وَالشَّمْسَ وَالْقَمَرَ ۖ كُلٌّ فِي فَلَكٍ يَسْبَحُونَ',
    englishTranslationFallback:
      'And it is He who created the night and the day and the sun and the moon; all [heavenly bodies] in an orbit are swimming.',
    tadabburNote:
      'The verb "yasbahun" (swimming/gliding smoothly) evokes continuous, balanced motion along a defined trajectory (falak), including the Sun’s own orbit around the Milky Way.',
    modernDiscovery: {
      milestone: 'Elliptical Orbits & Galactic Solar Motion',
      evidence:
        'Planets orbit the Sun in ellipses, while the entire Solar System orbits the Milky Way center at ~230 km/s, completing one galactic year every ~230 million years.',
      yearOrObserver: 'Johannes Kepler (1609), Isaac Newton (1687), Gaia Space Observatory',
    },
    theoryJustification: {
      concept: 'Centripetal Balance & General Relativity',
      explanation:
        'An orbit is a continuous free-fall where forward tangential velocity balances inward gravitational curvature, keeping celestial bodies suspended without colliding.',
      keyEquationOrLaw: 'F = G(m₁m₂)/r²  &  T² ∝ a³ (Kepler’s 3rd Law)',
    },
    clubExperiment: {
      title: 'Gravity-Well Fabric Demonstration',
      duration: '20 mins',
      materials: [
        'Large stretchy spandex/lycra sheet or circular tablecloth',
        'Hula hoop or 4–6 students holding the edges taut',
        '1 heavy steel ball / bowling ball (Sun) & several marbles (Planets)',
      ],
      steps: [
        'Stretch the fabric tight and flat like empty spacetime.',
        'Place the heavy ball in the center — observe how it curves the fabric inward.',
        'Roll a marble tangentially along the edge (not straight at the center).',
        'Observe how the marble curves into an orbit before friction slows it down.',
      ],
      takeaway:
        'Mass curves spacetime, and tangential speed prevents planets from falling straight into the Sun.',
    },
  },
  {
    id: 'origin-universe',
    title: 'Joined-Together Origin (Big Bang)',
    category: 'Cosmology',
    surahName: 'Al-Anbiya',
    surahNumber: 21,
    ayahNumber: 30,
    ayahRef: '21:30',
    arabicTextFallback:
      'أَوَلَمْ يَرَ الَّذِينَ كَفَرُوا أَنَّ السَّمَاوَاتِ وَالْأَرْضَ كَانَتَا رَتْقًا فَفَتَقْنَاهُمَا',
    englishTranslationFallback:
      'Have those who disbelieved not considered that the heavens and the earth were a joined entity, and We separated them...',
    tadabburNote:
      'The pairing of "ratq" (a single fused/joined mass) and "fatq" (splitting/unfolding apart) invites contemplation alongside modern evidence of a hot, dense cosmic beginning.',
    modernDiscovery: {
      milestone: 'Cosmic Microwave Background (CMB) Radiation',
      evidence:
        'In 1965, Penzias & Wilson detected a uniform 2.725 K microwave afterglow filling the entire sky — the thermal echo of the early universe ~380,000 years after the Big Bang.',
      yearOrObserver: 'Arno Penzias & Robert Wilson (1965), COBE, WMAP & Planck Satellites',
    },
    theoryJustification: {
      concept: 'Hot Big Bang & Primordial Nucleosynthesis',
      explanation:
        'Tracing cosmic expansion backward leads to an ultra-hot, ultra-dense state ~13.8 billion years ago. Predicted ratios of hydrogen (~75%) and helium (~25%) match astronomical observations.',
      keyEquationOrLaw: 'λ_max = b / T  (Wien’s Displacement Law for CMB cooling)',
    },
    clubExperiment: {
      title: 'Prism Spectroscopy & Cosmic Fingerprints',
      duration: '20 mins',
      materials: [
        'Glass prism or diffraction grating glasses',
        'White LED flashlight & sunlight (indirect)',
        'Colored cellophane or gas-discharge video comparison',
      ],
      steps: [
        'Shine white light through the prism onto white paper in a dim room to reveal the continuous rainbow spectrum.',
        'Discuss how astronomers split starlight the same way to read chemical fingerprints (hydrogen, helium) and measure redshift.',
        'Compare how a hotter object glows bluer while cooled primordial light stretched into invisible microwaves.',
      ],
      takeaway:
        'Light spectroscopy is how humanity reads the temperature, composition, and age of the universe.',
    },
  },
  {
    id: 'cosmic-iron',
    title: 'Sent-Down Iron & Supernovae',
    category: 'Nuclear Astrophysics',
    surahName: 'Al-Hadid',
    surahNumber: 57,
    ayahNumber: 25,
    ayahRef: '57:25',
    arabicTextFallback:
      'وَأَنزَلْنَا الْحَدِيدَ فِيهِ بَأْسٌ شَدِيدٌ وَمَنَافِعُ لِلنَّاسِ',
    englishTranslationFallback:
      'And We sent down iron, wherein is great military might and benefits for the people.',
    tadabburNote:
      'The word "anzalna" ("We sent down") is also used for blessings/provisions, yet astrophysicists note a remarkable physical parallel: Earth’s iron could not form inside our Sun.',
    modernDiscovery: {
      milestone: 'Stellar Nucleosynthesis & Iron-Core Supernovae',
      evidence:
        'Our Sun is only hot enough to fuse hydrogen into helium. Iron (atomic number 26) requires the extreme temperatures of massive stars and is scattered across space by supernova explosions before forming planets like Earth.',
      yearOrObserver: 'B²FH Paper (Burbidge, Burbidge, Fowler, Hoyle, 1957)',
    },
    theoryJustification: {
      concept: 'Nuclear Binding Energy Peak (Fe-56)',
      explanation:
        'Iron-56 sits near the peak of nuclear binding energy per nucleon. Fusing lighter elements releases energy, but fusing iron absorbs energy — triggering core-collapse supernovae that seed the cosmos with iron.',
      keyEquationOrLaw: 'E = Δm · c²  (Nuclear Fusion Energy Release)',
    },
    clubExperiment: {
      title: 'Magnetism & Meteorite Iron Detective',
      duration: '15 mins',
      materials: [
        'Strong neodymium magnet',
        'Collection of rocks, sand (black magnetic sand if available), and an iron nail',
        'Ziplock bag (to keep magnet clean)',
      ],
      steps: [
        'Place the magnet inside a ziplock bag and sweep it through dry sand or soil.',
        'Inspect tiny dark magnetic grains (magnetite/iron) clinging to the bag.',
        'Discuss how iron-nickel meteorites from asteroids contain the same cosmic iron forged in ancient supernovae.',
      ],
      takeaway:
        'Every iron atom in Earth’s core, our buildings, and even the hemoglobin in our blood originated in exploded stars.',
    },
  },
  {
    id: 'protected-canopy',
    title: 'Earth’s Protected Canopy',
    category: 'Planetary Science',
    surahName: 'Al-Anbiya',
    surahNumber: 21,
    ayahNumber: 32,
    ayahRef: '21:32',
    arabicTextFallback: 'وَجَعَلْنَا السَّمَاءَ سَقْفًا مَّحْفُوظًا ۖ وَهُمْ عَنْ آيَاتِهَا مُعْرِضُونَ',
    englishTranslationFallback:
      'And We made the sky a protected ceiling, but they, from its signs, are turning away.',
    tadabburNote:
      'Highlights the sky not as empty void, but as a structured shield preserving life below.',
    modernDiscovery: {
      milestone: 'Magnetosphere, Van Allen Belts & Ozone Shield',
      evidence:
        'Earth’s liquid-iron outer core generates a magnetic field deflecting deadly solar wind, while the stratospheric ozone layer (O₃) absorbs 97–99% of harmful UV-B/UV-C radiation and the mesosphere burns up millions of meteoroids daily.',
      yearOrObserver: 'James Van Allen (1958 Explorer 1), Atmospheric Satellite Missions',
    },
    theoryJustification: {
      concept: 'Lorentz Force & Photochemical Absorption',
      explanation:
        'Charged solar particles experience a magnetic Lorentz force perpendicular to their velocity, spiraling safely toward the poles (creating auroras) instead of stripping away our atmosphere like on Mars.',
      keyEquationOrLaw: 'F = q(v × B)  (Magnetic Deflection of Solar Wind)',
    },
    clubExperiment: {
      title: 'UV Shielding & Magnetic Deflection Demo',
      duration: '15 mins',
      materials: [
        'UV-sensitive color-changing beads (or tonic water under UV/sunlight)',
        'Sunglasses / sunscreen on clear plastic wrap',
        'Bar magnet + compass',
      ],
      steps: [
        'Place UV beads under clear plastic vs. plastic coated with UV-blocking sunscreen.',
        'Expose both to sunlight and compare how the "atmosphere" layer prevents UV color change.',
        'Move a magnet near a compass to visualize how Earth’s invisible magnetic field redirects charged particles.',
      ],
      takeaway:
        'Without our invisible atmospheric and magnetic shields, surface life on Earth would be exposed to lethal cosmic radiation.',
    },
  },
  {
    id: 'pulsing-stars',
    title: 'The Piercing & Knocking Star (Pulsars)',
    category: 'High-Energy Astrophysics',
    surahName: 'At-Tariq',
    surahNumber: 86,
    ayahNumber: 1,
    ayahRef: '86:1',
    arabicTextFallback: 'وَالسَّمَاءِ وَالطَّارِقِ ۝ وَمَا أَدْرَاكَ مَا الطَّارِقُ ۝ النَّجْمُ الثَّاقِبُ',
    englishTranslationFallback:
      'By the sky and the night comer — And what can make you know what is the night comer? It is the piercing star.',
    tadabburNote:
      'In Arabic, "At-Tariq" carries both the meaning of "night-visitor" and "that which knocks/beats rhythmically", paired with "Ath-Thaqib" (brightly piercing).',
    modernDiscovery: {
      milestone: 'Discovery of Radio Pulsars',
      evidence:
        'Rapidly rotating neutron stars emit twin beams of electromagnetic radiation. When converted to audio, their radio pulses sound like a steady rhythmic knock or heartbeat.',
      yearOrObserver: 'Jocelyn Bell Burnell & Antony Hewish (1967, PSR B1919+21)',
    },
    theoryJustification: {
      concept: 'Conservation of Angular Momentum',
      explanation:
        'When a massive star collapses into a 20-km-wide neutron star, its spin rate skyrockets — just like an ice skater pulling in their arms — sweeping magnetic beams across space up to hundreds of times per second.',
      keyEquationOrLaw: 'L = I × ω = constant  (Angular Momentum Conservation)',
    },
    clubExperiment: {
      title: 'Spinning Skater / Lighthouse Beam Lab',
      duration: '10 mins',
      materials: [
        'Swivel chair + two small water bottles (weights)',
        'Flashlight in a dim room',
      ],
      steps: [
        'Have a student sit on a swivel chair holding weights outstretched and spin slowly.',
        'Pull the weights inward toward the chest — watch the spin speed jump dramatically!',
        'Spin a flashlight like a lighthouse to show why an observer only sees a "pulse" when the beam sweeps past them.',
      ],
      takeaway:
        'A collapsing star’s tiny radius forces it to spin rapidly, turning it into a cosmic lighthouse (pulsar).',
    },
  },
];
