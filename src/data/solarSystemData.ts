export interface CelestialBody {
  id: string;
  name: string;
  arabicName: string;
  type: 'Star' | 'Terrestrial Planet' | 'Gas Giant' | 'Ice Giant';
  radius: number; // visual 3D radius
  distance: number; // visual orbit radius
  speed: number; // orbital speed multiplier
  color: string;
  emissive?: string;
  hasRings?: boolean;
  hasMoon?: boolean;
  diameterKm: string;
  distanceFromSun: string;
  orbitalPeriod: string;
  moonsCount: number;
  temperature: string;
  summary: string;
  facts: string[];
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
    distance: 0,
    speed: 0,
    color: '#FDB813',
    emissive: '#FF7B00',
    diameterKm: '1,392,700 km',
    distanceFromSun: '0 AU (Center)',
    orbitalPeriod: '230M yrs (Galactic)',
    moonsCount: 0,
    temperature: '5,500 °C (surface) / 15M °C (core)',
    summary:
      'A G-type main-sequence star whose nuclear fusion converts ~600 million tons of hydrogen into helium every second, powering life on Earth.',
    facts: [
      'Contains 99.86% of the entire mass of our Solar System.',
      'Light from the Sun takes about 8 minutes and 20 seconds to reach Earth.',
      'Orbits the center of the Milky Way at ~828,000 km/h.',
    ],
    quranNote: 'Surah Yunus (10:5) distinguishes the Sun as a glowing lamp (diya) and the Moon as reflected light (nur).',
  },
  {
    id: 'mercury',
    name: 'Mercury',
    arabicName: 'عطارد',
    type: 'Terrestrial Planet',
    radius: 0.36,
    distance: 4.2,
    speed: 1.6,
    color: '#9E9E9E',
    diameterKm: '4,879 km',
    distanceFromSun: '0.39 AU (57.9M km)',
    orbitalPeriod: '88 Earth days',
    moonsCount: 0,
    temperature: '-180 °C to 430 °C',
    summary:
      'The smallest and innermost planet, racing around the Sun faster than any other planet with extreme day-to-night temperature swings.',
    facts: [
      'Has a massive iron core taking up ~85% of the planet’s radius.',
      'Water ice exists inside permanently shadowed craters at its poles.',
      'One solar day on Mercury lasts 176 Earth days.',
    ],
  },
  {
    id: 'venus',
    name: 'Venus',
    arabicName: 'الزهرة',
    type: 'Terrestrial Planet',
    radius: 0.56,
    distance: 6.2,
    speed: 1.15,
    color: '#E6B87D',
    diameterKm: '12,104 km',
    distanceFromSun: '0.72 AU (108.2M km)',
    orbitalPeriod: '225 Earth days',
    moonsCount: 0,
    temperature: '465 °C (average)',
    summary:
      'Often called Earth’s twin in size, Venus has a thick carbon dioxide atmosphere that traps heat in a runaway greenhouse effect.',
    facts: [
      'Hottest planet in the Solar System — hotter than Mercury.',
      'Rotates backwards (retrograde) compared to most planets, so the Sun rises in the west.',
      'Its surface pressure is 92 times Earth’s — equivalent to 900m underwater.',
    ],
  },
  {
    id: 'earth',
    name: 'Earth',
    arabicName: 'الأرض',
    type: 'Terrestrial Planet',
    radius: 0.62,
    distance: 8.6,
    speed: 0.95,
    color: '#2E86DE',
    hasMoon: true,
    diameterKm: '12,742 km',
    distanceFromSun: '1.00 AU (149.6M km)',
    orbitalPeriod: '365.25 days',
    moonsCount: 1,
    temperature: '15 °C (global average)',
    summary:
      'Our home world — located in the Sun’s habitable zone with liquid water, an oxygen-rich atmosphere, and a protective magnetic field.',
    facts: [
      'Earth’s magnetosphere deflects harmful solar wind particles.',
      '71% of the surface is covered by liquid water oceans.',
      'Our Moon stabilizes Earth’s axial tilt (23.5°), keeping our seasons steady.',
    ],
    quranNote: 'Surah Al-Anbiya (21:32) highlights the sky as a "protected canopy" (saqfan mahfuzan).',
  },
  {
    id: 'mars',
    name: 'Mars',
    arabicName: 'المريخ',
    type: 'Terrestrial Planet',
    radius: 0.45,
    distance: 11.2,
    speed: 0.78,
    color: '#D35400',
    diameterKm: '6,779 km',
    distanceFromSun: '1.52 AU (227.9M km)',
    orbitalPeriod: '687 Earth days',
    moonsCount: 2,
    temperature: '-65 °C (average)',
    summary:
      'The Red Planet, colored by iron oxide dust. Home to Olympus Mons — the tallest volcano in the Solar System — and ancient riverbeds.',
    facts: [
      'Olympus Mons is ~21.9 km high, nearly 2.5× the height of Mount Everest.',
      'NASA’s Perseverance rover is actively searching Jezero Crater for signs of ancient microbial life.',
      'Has two small moons: Phobos and Deimos.',
    ],
  },
  {
    id: 'jupiter',
    name: 'Jupiter',
    arabicName: 'المشتري',
    type: 'Gas Giant',
    radius: 1.28,
    distance: 15.2,
    speed: 0.48,
    color: '#D4A373',
    diameterKm: '139,820 km',
    distanceFromSun: '5.20 AU (778.5M km)',
    orbitalPeriod: '11.86 Earth years',
    moonsCount: 95,
    temperature: '-110 °C (cloud tops)',
    summary:
      'The largest planet in our Solar System. Its immense gravity helps shield the inner planets by deflecting or capturing stray comets and asteroids.',
    facts: [
      'The Great Red Spot is a storm wider than Earth that has raged for over 300 years.',
      'Has the shortest day of any planet — rotating once every ~10 hours.',
      'Its moon Europa hides a subsurface saltwater ocean beneath an icy crust.',
    ],
  },
  {
    id: 'saturn',
    name: 'Saturn',
    arabicName: 'زحل',
    type: 'Gas Giant',
    radius: 1.05,
    distance: 19.6,
    speed: 0.36,
    color: '#E9C46A',
    hasRings: true,
    diameterKm: '116,460 km',
    distanceFromSun: '9.58 AU (1.43B km)',
    orbitalPeriod: '29.45 Earth years',
    moonsCount: 146,
    temperature: '-140 °C (cloud tops)',
    summary:
      'Famed for its dazzling ring system made of billions of ice and rock particles, Saturn is less dense than liquid water.',
    facts: [
      'Saturn’s rings span up to 282,000 km across, yet are often only ~10 meters thick.',
      'Its moon Titan has liquid methane lakes and a thick nitrogen atmosphere.',
      'A persistent hexagonal jet stream swirls at its north pole.',
    ],
  },
  {
    id: 'uranus',
    name: 'Uranus',
    arabicName: 'أورانوس',
    type: 'Ice Giant',
    radius: 0.78,
    distance: 23.8,
    speed: 0.26,
    color: '#76D7C4',
    diameterKm: '50,724 km',
    distanceFromSun: '19.2 AU (2.87B km)',
    orbitalPeriod: '84 Earth years',
    moonsCount: 28,
    temperature: '-195 °C',
    summary:
      'An ice giant that spins almost completely on its side (98° tilt), giving it extreme 42-year-long summers and winters at each pole.',
    facts: [
      'Methane in its upper atmosphere absorbs red light, giving it a cyan-blue hue.',
      'Was the first planet discovered with a telescope (by William Herschel in 1781).',
      'Has 13 faint, dark rings.',
    ],
  },
  {
    id: 'neptune',
    name: 'Neptune',
    arabicName: 'نبتون',
    type: 'Ice Giant',
    radius: 0.74,
    distance: 27.6,
    speed: 0.2,
    color: '#3B82F6',
    diameterKm: '49,244 km',
    distanceFromSun: '30.1 AU (4.50B km)',
    orbitalPeriod: '164.8 Earth years',
    moonsCount: 16,
    temperature: '-200 °C',
    summary:
      'The farthest major planet, whipped by supersonic winds reaching 2,100 km/h — the fastest planetary winds in the Solar System.',
    facts: [
      'First planet predicted by mathematics before it was ever seen through a telescope.',
      'Its largest moon Triton orbits backwards and erupts nitrogen geysers.',
      'Completed its first full orbit since discovery in 2011.',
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
