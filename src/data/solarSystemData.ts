export interface PlanetLayer {
  name: string;
  color: string;
  thickness: string;
  composition: string;
}

export interface CelestialBody {
  id: string;
  name: string;
  arabicName: string;
  type: 'Star' | 'Terrestrial Planet' | 'Gas Giant' | 'Ice Giant';
  radius: number; // visual 3D radius (symbolic)
  relativeRadius: number; // proportional visual radius
  distance: number; // visual orbit radius
  speed: number; // orbital angular speed factor
  j2000LongitudeDeg: number; // mean longitude at J2000 epoch
  orbitalPeriodDays: number; // sidereal period in Earth days
  axialTiltDeg: number;
  color: string;
  emissive?: string;
  hasRings?: boolean;
  hasMoon?: boolean;
  diameterKm: string;
  massEarth: string;
  distanceFromSun: string;
  orbitalPeriod: string;
  rotationPeriod: string;
  moonsCount: number;
  temperature: string;
  summary: string;
  facts: string[];
  layers: PlanetLayer[];
  quranNote?: string;
}

export interface DeepSkyObject {
  id: string;
  name: string;
  arabicName: string;
  catalogId: string;
  category: 'Nebula' | 'Galaxy' | 'Black Hole' | 'Star-Forming Region';
  distanceLightYears: string;
  sizeLightYears: string;
  constellation: string;
  primaryColor: string;
  secondaryColor: string;
  discoveryNote: string;
  scientificProof: string;
  quranReflection: string;
  imageQuery: string;
}

export const SOLAR_SYSTEM_BODIES: CelestialBody[] = [
  {
    id: 'sun',
    name: 'Sun',
    arabicName: 'الشمس',
    type: 'Star',
    radius: 2.3,
    relativeRadius: 3.4,
    distance: 0,
    speed: 0,
    j2000LongitudeDeg: 0,
    orbitalPeriodDays: 1,
    axialTiltDeg: 7.25,
    color: '#FDB813',
    emissive: '#FF7B00',
    diameterKm: '1,392,700 km',
    massEarth: '333,000 × Earth',
    distanceFromSun: '0 AU (Center)',
    orbitalPeriod: '230M yrs (Galactic)',
    rotationPeriod: '25.4 Earth days',
    moonsCount: 0,
    temperature: '5,500 °C (surface) / 15M °C (core)',
    summary:
      'A G-type main-sequence star whose nuclear fusion converts ~600 million tons of hydrogen into helium every second, powering life on Earth.',
    facts: [
      'Contains 99.86% of the entire mass of our Solar System.',
      'Light from the Sun takes about 8 minutes and 20 seconds to reach Earth.',
      'Orbits the center of the Milky Way at ~828,000 km/h.',
    ],
    layers: [
      { name: 'Core', color: '#FFFBEB', thickness: '0 – 175,000 km', composition: '15M °C hydrogen-to-helium fusion plasma' },
      { name: 'Radiative Zone', color: '#FDE047', thickness: '300,000 km', composition: 'Dense ionized hydrogen & helium' },
      { name: 'Convective Zone', color: '#F97316', thickness: '200,000 km', composition: 'Boiling plasma convection cells' },
      { name: 'Photosphere', color: '#FDB813', thickness: '~500 km', composition: 'Visible glowing solar surface' },
    ],
    quranNote: 'Surah Yunus (10:5) distinguishes the Sun as a glowing lamp (diya) and the Moon as reflected light (nur).',
  },
  {
    id: 'mercury',
    name: 'Mercury',
    arabicName: 'عطارد',
    type: 'Terrestrial Planet',
    radius: 0.36,
    relativeRadius: 0.24,
    distance: 4.3,
    speed: 1.6,
    j2000LongitudeDeg: 252.25,
    orbitalPeriodDays: 87.97,
    axialTiltDeg: 0.03,
    color: '#9E9E9E',
    diameterKm: '4,879 km',
    massEarth: '0.055 × Earth',
    distanceFromSun: '0.39 AU (57.9M km)',
    orbitalPeriod: '88 Earth days',
    rotationPeriod: '58.6 Earth days',
    moonsCount: 0,
    temperature: '-180 °C to 430 °C',
    summary:
      'The smallest and innermost planet, racing around the Sun faster than any other planet with extreme day-to-night temperature swings.',
    facts: [
      'Has a massive iron core taking up ~85% of the planet’s radius.',
      'Water ice exists inside permanently shadowed craters at its poles.',
      'One solar day on Mercury lasts 176 Earth days.',
    ],
    layers: [
      { name: 'Metallic Core', color: '#F59E0B', thickness: '~2,070 km radius', composition: 'Solid inner + molten outer iron-nickel' },
      { name: 'Silicate Mantle', color: '#78716C', thickness: '~400 km', composition: 'Magnesium-iron silicate rock' },
      { name: 'Cratered Crust', color: '#A8A29E', thickness: '~35 km', composition: 'Basaltic & anorthositic regolith' },
    ],
  },
  {
    id: 'venus',
    name: 'Venus',
    arabicName: 'الزهرة',
    type: 'Terrestrial Planet',
    radius: 0.56,
    relativeRadius: 0.52,
    distance: 6.4,
    speed: 1.15,
    j2000LongitudeDeg: 181.98,
    orbitalPeriodDays: 224.7,
    axialTiltDeg: 177.36,
    color: '#E6B87D',
    diameterKm: '12,104 km',
    massEarth: '0.815 × Earth',
    distanceFromSun: '0.72 AU (108.2M km)',
    orbitalPeriod: '225 Earth days',
    rotationPeriod: '243 Earth days (retrograde)',
    moonsCount: 0,
    temperature: '465 °C (average)',
    summary:
      'Often called Earth’s twin in size, Venus has a thick carbon dioxide atmosphere that traps heat in a runaway greenhouse effect.',
    facts: [
      'Hottest planet in the Solar System — hotter than Mercury.',
      'Rotates backwards (retrograde) compared to most planets, so the Sun rises in the west.',
      'Its surface pressure is 92 times Earth’s — equivalent to 900m underwater.',
    ],
    layers: [
      { name: 'Iron Core', color: '#F97316', thickness: '~3,200 km radius', composition: 'Iron-nickel metallic core' },
      { name: 'Rocky Mantle', color: '#B45309', thickness: '~2,800 km', composition: 'Hot silicate rock' },
      { name: 'Basalt Crust & CO₂ Clouds', color: '#E6B87D', thickness: '~50 km crust', composition: 'Volcanic plains under sulfuric acid clouds' },
    ],
  },
  {
    id: 'earth',
    name: 'Earth',
    arabicName: 'الأرض',
    type: 'Terrestrial Planet',
    radius: 0.62,
    relativeRadius: 0.55,
    distance: 8.8,
    speed: 0.95,
    j2000LongitudeDeg: 100.46,
    orbitalPeriodDays: 365.256,
    axialTiltDeg: 23.44,
    color: '#2E86DE',
    hasMoon: true,
    diameterKm: '12,742 km',
    massEarth: '1.00 × Earth',
    distanceFromSun: '1.00 AU (149.6M km)',
    orbitalPeriod: '365.25 days',
    rotationPeriod: '23h 56m',
    moonsCount: 1,
    temperature: '15 °C (global average)',
    summary:
      'Our home world — located in the Sun’s habitable zone with liquid water, an oxygen-rich atmosphere, and a protective magnetic field.',
    facts: [
      'Earth’s magnetosphere deflects harmful solar wind particles.',
      '71% of the surface is covered by liquid water oceans.',
      'Our Moon stabilizes Earth’s axial tilt (23.5°), keeping our seasons steady.',
    ],
    layers: [
      { name: 'Inner Core', color: '#FEF08A', thickness: '1,220 km radius', composition: 'Solid iron-nickel alloy (~5,400 °C)' },
      { name: 'Outer Core', color: '#F97316', thickness: '2,200 km', composition: 'Liquid iron-nickel generating magnetosphere' },
      { name: 'Mantle', color: '#DC2626', thickness: '2,900 km', composition: 'Convecting silicate rock' },
      { name: 'Crust & Hydrosphere', color: '#2E86DE', thickness: '5–70 km', composition: 'Tectonic plates, oceans & N₂/O₂ atmosphere' },
    ],
    quranNote: 'Surah Al-Anbiya (21:32) highlights the sky as a "protected canopy" (saqfan mahfuzan).',
  },
  {
    id: 'mars',
    name: 'Mars',
    arabicName: 'المريخ',
    type: 'Terrestrial Planet',
    radius: 0.45,
    relativeRadius: 0.31,
    distance: 11.4,
    speed: 0.78,
    j2000LongitudeDeg: 355.45,
    orbitalPeriodDays: 686.98,
    axialTiltDeg: 25.19,
    color: '#D35400',
    diameterKm: '6,779 km',
    massEarth: '0.107 × Earth',
    distanceFromSun: '1.52 AU (227.9M km)',
    orbitalPeriod: '687 Earth days',
    rotationPeriod: '24h 37m',
    moonsCount: 2,
    temperature: '-65 °C (average)',
    summary:
      'The Red Planet, colored by iron oxide dust. Home to Olympus Mons — the tallest volcano in the Solar System — and ancient riverbeds.',
    facts: [
      'Olympus Mons is ~21.9 km high, nearly 2.5× the height of Mount Everest.',
      'NASA’s Perseverance rover is actively searching Jezero Crater for signs of ancient microbial life.',
      'Has two small moons: Phobos and Deimos.',
    ],
    layers: [
      { name: 'Core', color: '#F59E0B', thickness: '~1,830 km radius', composition: 'Liquid iron, nickel & sulfur' },
      { name: 'Silicate Mantle', color: '#B45309', thickness: '~1,500 km', composition: 'Dormant silicate rock' },
      { name: 'Iron-Oxide Crust', color: '#D35400', thickness: '~50 km', composition: 'Basalt covered in rusty iron-oxide dust' },
    ],
  },
  {
    id: 'jupiter',
    name: 'Jupiter',
    arabicName: 'المشتري',
    type: 'Gas Giant',
    radius: 1.28,
    relativeRadius: 1.9,
    distance: 15.6,
    speed: 0.48,
    j2000LongitudeDeg: 34.4,
    orbitalPeriodDays: 4332.59,
    axialTiltDeg: 3.13,
    color: '#D4A373',
    diameterKm: '139,820 km',
    massEarth: '317.8 × Earth',
    distanceFromSun: '5.20 AU (778.5M km)',
    orbitalPeriod: '11.86 Earth years',
    rotationPeriod: '9h 55m',
    moonsCount: 95,
    temperature: '-110 °C (cloud tops)',
    summary:
      'The largest planet in our Solar System. Its immense gravity helps shield the inner planets by deflecting or capturing stray comets and asteroids.',
    facts: [
      'The Great Red Spot is a storm wider than Earth that has raged for over 300 years.',
      'Has the shortest day of any planet — rotating once every ~10 hours.',
      'Its moon Europa hides a subsurface saltwater ocean beneath an icy crust.',
    ],
    layers: [
      { name: 'Rocky/Icy Core', color: '#94A3B8', thickness: '~10,000 km', composition: 'Dense rock, metal & compressed ices' },
      { name: 'Metallic Hydrogen', color: '#38BDF8', thickness: '~40,000 km', composition: 'Electrically conductive liquid metal hydrogen' },
      { name: 'Molecular Hydrogen & Clouds', color: '#D4A373', thickness: '~20,000 km', composition: 'Hydrogen, helium & ammonia storm bands' },
    ],
  },
  {
    id: 'saturn',
    name: 'Saturn',
    arabicName: 'زحل',
    type: 'Gas Giant',
    radius: 1.05,
    relativeRadius: 1.6,
    distance: 20.0,
    speed: 0.36,
    j2000LongitudeDeg: 49.94,
    orbitalPeriodDays: 10759.22,
    axialTiltDeg: 26.73,
    color: '#E9C46A',
    hasRings: true,
    diameterKm: '116,460 km',
    massEarth: '95.2 × Earth',
    distanceFromSun: '9.58 AU (1.43B km)',
    orbitalPeriod: '29.45 Earth years',
    rotationPeriod: '10h 33m',
    moonsCount: 146,
    temperature: '-140 °C (cloud tops)',
    summary:
      'Famed for its dazzling ring system made of billions of ice and rock particles, Saturn is less dense than liquid water.',
    facts: [
      'Saturn’s rings span up to 282,000 km across, yet are often only ~10 meters thick.',
      'Its moon Titan has liquid methane lakes and a thick nitrogen atmosphere.',
      'A persistent hexagonal jet stream swirls at its north pole.',
    ],
    layers: [
      { name: 'Dense Core', color: '#94A3B8', thickness: '~12,000 km', composition: 'Silicate rock & high-pressure ice' },
      { name: 'Metallic Hydrogen', color: '#60A5FA', thickness: '~20,000 km', composition: 'Liquid metallic hydrogen' },
      { name: 'Outer Gas Envelope', color: '#E9C46A', thickness: '~28,000 km', composition: 'Molecular hydrogen, helium & ice rings' },
    ],
  },
  {
    id: 'uranus',
    name: 'Uranus',
    arabicName: 'أورانوس',
    type: 'Ice Giant',
    radius: 0.78,
    relativeRadius: 0.95,
    distance: 24.2,
    speed: 0.26,
    j2000LongitudeDeg: 313.23,
    orbitalPeriodDays: 30688.5,
    axialTiltDeg: 97.77,
    color: '#76D7C4',
    diameterKm: '50,724 km',
    massEarth: '14.5 × Earth',
    distanceFromSun: '19.2 AU (2.87B km)',
    orbitalPeriod: '84 Earth years',
    rotationPeriod: '17h 14m (sideways)',
    moonsCount: 28,
    temperature: '-195 °C',
    summary:
      'An ice giant that spins almost completely on its side (98° tilt), giving it extreme 42-year-long summers and winters at each pole.',
    facts: [
      'Methane in its upper atmosphere absorbs red light, giving it a cyan-blue hue.',
      'Was the first planet discovered with a telescope (by William Herschel in 1781).',
      'Has 13 faint, dark rings.',
    ],
    layers: [
      { name: 'Rocky Core', color: '#64748B', thickness: '~5,000 km', composition: 'Silicate & iron-nickel rock' },
      { name: 'Ionic Ice Mantle', color: '#0EA5E9', thickness: '~15,000 km', composition: 'Superheated water, ammonia & methane ices' },
      { name: 'Methane Atmosphere', color: '#76D7C4', thickness: '~5,000 km', composition: 'Hydrogen, helium & methane haze' },
    ],
  },
  {
    id: 'neptune',
    name: 'Neptune',
    arabicName: 'نبتون',
    type: 'Ice Giant',
    radius: 0.74,
    relativeRadius: 0.92,
    distance: 28.0,
    speed: 0.2,
    j2000LongitudeDeg: 304.88,
    orbitalPeriodDays: 60182,
    axialTiltDeg: 28.32,
    color: '#3B82F6',
    diameterKm: '49,244 km',
    massEarth: '17.1 × Earth',
    distanceFromSun: '30.1 AU (4.50B km)',
    orbitalPeriod: '164.8 Earth years',
    rotationPeriod: '16h 06m',
    moonsCount: 16,
    temperature: '-200 °C',
    summary:
      'The farthest major planet, whipped by supersonic winds reaching 2,100 km/h — the fastest planetary winds in the Solar System.',
    facts: [
      'First planet predicted by mathematics before it was ever seen through a telescope.',
      'Its largest moon Triton orbits backwards and erupts nitrogen geysers.',
      'Completed its first full orbit since discovery in 2011.',
    ],
    layers: [
      { name: 'Rocky Core', color: '#475569', thickness: '~5,500 km', composition: 'Iron, nickel & silicates' },
      { name: 'Ice Mantle', color: '#1D4ED8', thickness: '~14,000 km', composition: 'Dense water, ammonia & methane fluid' },
      { name: 'Supersonic Atmosphere', color: '#3B82F6', thickness: '~5,000 km', composition: 'Hydrogen, helium & methane storm bands' },
    ],
  },
];

export const DEEP_SKY_OBJECTS: DeepSkyObject[] = [
  {
    id: 'orion-nebula',
    name: 'Orion Nebula',
    arabicName: 'سديم الجبار',
    catalogId: 'M42 / NGC 1976',
    category: 'Nebula',
    distanceLightYears: '1,344 light-years',
    sizeLightYears: '24 light-years across',
    constellation: 'Orion',
    primaryColor: '#25D162',
    secondaryColor: '#38BDF8',
    discoveryNote:
      'One of the brightest nebulae visible to the naked eye, serving as a massive stellar nursery where thousands of new stars and protoplanetary disks are forming.',
    scientificProof:
      'Hubble and JWST infrared observations reveal young protostars surrounded by dusty disks ("proplyds") actively condensing under gravity.',
    quranReflection:
      'Reflects the ongoing cosmic creation and transformation of matter (Surah Fatir 35:1 — "He increases in creation what He wills").',
    imageQuery: 'Orion Nebula',
  },
  {
    id: 'andromeda',
    name: 'Andromeda Galaxy',
    arabicName: 'مجرة المرأة المسلسلة',
    catalogId: 'M31 / NGC 224',
    category: 'Galaxy',
    distanceLightYears: '2.537 million light-years',
    sizeLightYears: '152,000 light-years across',
    constellation: 'Andromeda',
    primaryColor: '#60A5FA',
    secondaryColor: '#25D162',
    discoveryNote:
      'The nearest major spiral galaxy to our Milky Way, containing roughly 1 trillion stars. First recorded by the Persian Muslim astronomer Abd al-Rahman al-Sufi in 964 CE as the "Little Cloud".',
    scientificProof:
      'Edwin Hubble’s 1923 Cepheid variable measurements proved Andromeda lies far outside the Milky Way, revealing a universe filled with billions of galaxies.',
    quranReflection:
      'Highlights the vast scale of creation and historical Muslim astronomy’s contribution to mapping the heavens.',
    imageQuery: 'Andromeda Galaxy',
  },
  {
    id: 'sagittarius-a',
    name: 'Sagittarius A* Black Hole',
    arabicName: 'الثقب الأسود الرامي أ*',
    catalogId: 'Sgr A*',
    category: 'Black Hole',
    distanceLightYears: '26,670 light-years',
    sizeLightYears: 'Event Horizon ~24M km',
    constellation: 'Sagittarius',
    primaryColor: '#F59E0B',
    secondaryColor: '#EF4444',
    discoveryNote:
      'The supermassive black hole at the heart of our Milky Way galaxy, weighing roughly 4.15 million times the mass of our Sun.',
    scientificProof:
      'Directly imaged by the Event Horizon Telescope (EHT) in 2022, and confirmed by tracking star S2 orbiting at 7,650 km/s (Nobel Prize 2020).',
    quranReflection:
      'Reminds youth of extreme gravitational phenomena and unseen cosmic forces ("By what you see and what you do not see" — Al-Haqqah 69:38-39).',
    imageQuery: 'Sagittarius A black hole',
  },
  {
    id: 'pillars-of-creation',
    name: 'Pillars of Creation (Eagle Nebula)',
    arabicName: 'أعمدة الخلق',
    catalogId: 'M16 / NGC 6611',
    category: 'Star-Forming Region',
    distanceLightYears: '6,500–7,000 light-years',
    sizeLightYears: '4–5 light-years tall',
    constellation: 'Serpens',
    primaryColor: '#10B981',
    secondaryColor: '#FBBF24',
    discoveryNote:
      'Towering columns of cool interstellar hydrogen gas and dust sculpted by intense ultraviolet radiation from nearby massive stars.',
    scientificProof:
      'JWST’s NIRCam penetrates the opaque dust pillars to show newborn red stars emerging at the tips of the gaseous columns.',
    quranReflection:
      'Illustrates how stars emerge from cosmic "smoke" (dukhan) — echoing Surah Fussilat (41:11).',
    imageQuery: 'Pillars of Creation',
  },
];

// Iconic constellations rendered on the celestial sphere in Night Sky / Orbit views
export interface ConstellationData {
  name: string;
  arabicName: string;
  stars: [number, number, number][]; // unit vectors scaled to sky dome
  lines: [number, number][]; // index pairs
}

function raDecToVec(raHours: number, decDeg: number, r = 92): [number, number, number] {
  const ra = (raHours / 24) * Math.PI * 2;
  const dec = (decDeg * Math.PI) / 180;
  return [
    r * Math.cos(dec) * Math.cos(ra),
    r * Math.sin(dec),
    r * Math.cos(dec) * Math.sin(ra),
  ];
}

export const CONSTELLATIONS: ConstellationData[] = [
  {
    name: 'Orion',
    arabicName: 'الجبار',
    stars: [
      raDecToVec(5.92, 7.4),   // 0 Betelgeuse
      raDecToVec(5.42, 6.35),  // 1 Bellatrix
      raDecToVec(5.53, -0.3),  // 2 Mintaka
      raDecToVec(5.6, -1.2),   // 3 Alnilam
      raDecToVec(5.68, -1.94), // 4 Alnitak
      raDecToVec(5.24, -8.2),  // 5 Rigel
      raDecToVec(5.79, -9.67), // 6 Saiph
    ],
    lines: [
      [0, 1], [0, 4], [1, 2], [2, 3], [3, 4], [2, 5], [4, 6], [5, 6],
    ],
  },
  {
    name: 'Ursa Major',
    arabicName: 'الدب الأكبر',
    stars: [
      raDecToVec(11.06, 61.75), // 0 Dubhe
      raDecToVec(11.03, 56.38), // 1 Merak
      raDecToVec(11.9, 53.69),  // 2 Phecda
      raDecToVec(12.26, 57.03), // 3 Megrez
      raDecToVec(12.9, 55.96),  // 4 Alioth
      raDecToVec(13.4, 54.93),  // 5 Mizar
      raDecToVec(13.79, 49.31), // 6 Alkaid
    ],
    lines: [
      [0, 1], [1, 2], [2, 3], [3, 0], [3, 4], [4, 5], [5, 6],
    ],
  },
  {
    name: 'Cassiopeia',
    arabicName: 'ذات الكرسي',
    stars: [
      raDecToVec(0.15, 59.15),
      raDecToVec(0.68, 56.54),
      raDecToVec(0.95, 60.72),
      raDecToVec(1.43, 60.24),
      raDecToVec(1.91, 63.67),
    ],
    lines: [
      [0, 1], [1, 2], [2, 3], [3, 4],
    ],
  },
  {
    name: 'Scorpius',
    arabicName: 'العقرب',
    stars: [
      raDecToVec(16.0, -22.6),
      raDecToVec(16.49, -26.43), // Antares
      raDecToVec(16.84, -34.29),
      raDecToVec(17.2, -43.24),
      raDecToVec(17.56, -37.1),
    ],
    lines: [
      [0, 1], [1, 2], [2, 3], [3, 4],
    ],
  },
];
