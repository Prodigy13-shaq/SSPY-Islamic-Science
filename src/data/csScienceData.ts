export interface CsScienceModule {
  id: 'orbital-sim' | 'binary-telemetry' | 'redshift-spec' | 'exoplanet-ai';
  badge: string;
  title: string;
  subtitle: string;
  discipline: 'Computational Physics' | 'Deep-Space Networking' | 'Signal Processing' | 'Astronomy AI';
  ayahRef: string;
  surahName: string;
  arabicText: string;
  englishTranslation: string;
  explanation: string;
  docSections: {
    heading: string;
    body: string;
  }[];
  codeTitle: string;
  codeLanguage: string;
  codeSnippet: string;
  experimentPrompt: string;
}

export const CS_SCIENCE_MODULES: CsScienceModule[] = [
  {
    id: 'orbital-sim',
    badge: 'LAB 01 · SIMULATION',
    title: 'Orbital Mechanics & Keplerian Computation',
    subtitle: 'Simulate planetary velocities, escape speeds, and orbital periods using Newton’s Gravity and Kepler’s 3rd Law.',
    discipline: 'Computational Physics',
    ayahRef: '55:5',
    surahName: 'Ar-Rahman',
    arabicText: 'الشَّمْسُ وَالْقَمَرُ بِحُسْبَانٍ',
    englishTranslation: 'The sun and the moon [move] by precise calculation.',
    explanation:
      'The Arabic word "husban" denotes exact mathematical reckoning. In computational astrophysics, every spacecraft trajectory and planetary orbit is solved through differential equations of gravity — proving the cosmos runs on lawful, computable precision.',
    docSections: [
      {
        heading: 'How Computers Predict Planetary Orbits',
        body: 'Astrophysicists solve Newton’s law of universal gravitation numerically in tiny time steps (Δt) using algorithms like Velocity Verlet or Runge-Kutta (RK4). Even small rounding errors accumulate over centuries, which is why NASA’s JPL Horizons system uses high-precision floating-point ephemerides.',
      },
      {
        heading: 'Key Equations Used in This Simulator',
        body: 'Circular orbital speed v = √(GM / r), escape velocity v_esc = √(2GM / r), and Kepler’s Third Law T = √(a³ / M) where a is distance in Astronomical Units (AU) and M is star mass in Solar Masses.',
      },
    ],
    codeTitle: 'kepler_orbit.py',
    codeLanguage: 'python',
    codeSnippet: `import math

G = 6.67430e-11       # Gravitational constant (m^3 kg^-1 s^-2)
M_SUN = 1.9885e30     # Mass of the Sun (kg)
AU = 1.496e11         # 1 Astronomical Unit (meters)

def orbital_telemetry(radius_au: float, star_mass_solar: float = 1.0):
    r = radius_au * AU
    m = star_mass_solar * M_SUN
    v_orbit_kms = math.sqrt(G * m / r) / 1000.0
    v_escape_kms = math.sqrt(2 * G * m / r) / 1000.0
    period_years = math.sqrt((radius_au ** 3) / star_mass_solar)
    return {
        "orbital_speed_kms": round(v_orbit_kms, 2),
        "escape_speed_kms": round(v_escape_kms, 2),
        "period_years": round(period_years, 3),
    }

print("Earth:", orbital_telemetry(1.0))
print("Mars: ", orbital_telemetry(1.524))`,
    experimentPrompt:
      'Try doubling the Star Mass to 2.0 M☉ while keeping Earth at 1.0 AU — notice how Earth’s orbital speed jumps from 29.78 km/s to 42.12 km/s to stay in orbit!',
  },
  {
    id: 'binary-telemetry',
    badge: 'LAB 02 · TELEMETRY',
    title: 'Deep-Space Binary & Error-Correcting Codes',
    subtitle: 'Encode messages into 8-bit spacecraft telemetry packets with parity bits used to survive cosmic radiation.',
    discipline: 'Deep-Space Networking',
    ayahRef: '54:49',
    surahName: 'Al-Qamar',
    arabicText: 'إِنَّا كُلَّ شَيْءٍ خَلَقْنَاهُ بِقَدَرٍ',
    englishTranslation: 'Indeed, all things We created with predestined measure.',
    explanation:
      'Communication across billions of kilometers of space relies on discrete information theory — measuring signals in exact bits (0s and 1s) and adding mathematical redundancy so faint radio waves from Voyager or Mars rovers arrive intact.',
    docSections: [
      {
        heading: 'Why Space Probes Need Error-Correcting Codes',
        body: 'Solar flares and cosmic rays can flip a transmitted 0 into a 1 during its hours-long journey through space. NASA’s Deep Space Network uses parity checks, Reed-Solomon, and Turbo/LDPC codes to detect and repair corrupted bits automatically.',
      },
      {
        heading: '8-Bit ASCII + Even Parity Frame',
        body: 'Each character is converted into 8 binary bits, followed by a 9th parity bit chosen so the total number of 1s is always even. If a single cosmic ray flips any bit, the receiver immediately detects an odd count!',
      },
    ],
    codeTitle: 'dsn_telemetry.py',
    codeLanguage: 'python',
    codeSnippet: `def encode_space_packet(message: str) -> list[str]:
    packets = []
    for ch in message:
        bits = format(ord(ch), "08b")
        parity = "0" if bits.count("1") % 2 == 0 else "1"
        packets.append(f"{bits}|{parity}")
    return packets

frame = encode_space_packet("SSPY")
print("Deep-Space Binary Frame:", " ".join(frame))`,
    experimentPrompt:
      'Type your name or club callsign below, then inspect how each letter transforms into 8 data bits + 1 teal parity check bit.',
  },
  {
    id: 'redshift-spec',
    badge: 'LAB 03 · SPECTROSCOPY',
    title: 'Galactic Redshift & Spectral Signal Analysis',
    subtitle: 'Measure how expanding spacetime stretches starlight wavelengths from visible colors into the infrared.',
    discipline: 'Signal Processing',
    ayahRef: '51:47',
    surahName: 'Adh-Dhariyat',
    arabicText: 'وَالسَّمَاءَ بَنَيْنَاهَا بِأَيْدٍ وَإِنَّا لَمُوسِعُونَ',
    englishTranslation: 'And the heaven We constructed with strength, and indeed, We are [its] expander.',
    explanation:
      'Spectroscopy turns starlight into digital arrays of intensity vs. wavelength. By computing the shift of known Hydrogen spectral lines, astronomers proved galaxies are receding as space itself expands.',
    docSections: [
      {
        heading: 'Digital Spectroscopy in Python',
        body: 'Telescopes like JWST record light through diffraction gratings onto infrared sensors. Software matches observed absorption lines (λ_obs) against laboratory rest wavelengths (λ_rest), such as Hydrogen-alpha at 656.3 nm.',
      },
      {
        heading: 'Redshift Formula',
        body: 'z = (λ_observed − λ_rest) / λ_rest. When z > 0, the light is shifted toward longer (redder) wavelengths — the exact fingerprint of cosmic expansion.',
      },
    ],
    codeTitle: 'redshift_analyzer.py',
    codeLanguage: 'python',
    codeSnippet: `C_KMS = 299792.458  # Speed of light (km/s)
H_ALPHA_REST_NM = 656.28

def compute_redshift(observed_nm: float):
    z = (observed_nm - H_ALPHA_REST_NM) / H_ALPHA_REST_NM
    # Relativistic recession velocity fraction (v/c)
    beta = ((1 + z) ** 2 - 1) / ((1 + z) ** 2 + 1)
    return {"z": round(z, 3), "velocity_kms": round(beta * C_KMS, 1)}

print(compute_redshift(787.5))  # z = 0.200`,
    experimentPrompt:
      'Slide the Redshift (z) control below from 0.0 to 2.0 and watch the Hydrogen-alpha line move out of visible red into the invisible infrared where JWST observes.',
  },
  {
    id: 'exoplanet-ai',
    badge: 'LAB 04 · AI & DATA',
    title: 'Exoplanet Transit Detection & Light Curves',
    subtitle: 'Discover how data science algorithms detect distant worlds by spotting microscopic dips in starlight.',
    discipline: 'Astronomy AI',
    ayahRef: '67:3',
    surahName: 'Al-Mulk',
    arabicText: 'الَّذِي خَلَقَ سَبْعَ سَمَاوَاتٍ طِبَاقًا ۖ مَّا تَرَىٰ فِي خَلْقِ الرَّحْمَٰنِ مِن تَفَاوُتٍ',
    englishTranslation:
      '[And] who created seven heavens in layers. You do not see in the creation of the Most Merciful any inconsistency.',
    explanation:
      'Over 5,500 exoplanets have been discovered not by seeing them directly, but by analyzing millions of brightness measurements over time — looking for tiny, rhythmic drops in starlight when a planet crosses in front of its star.',
    docSections: [
      {
        heading: 'The Transit Photometry Algorithm',
        body: 'When a planet of radius R_p passes in front of a star of radius R_★, the star’s brightness drops by ΔF = (R_p / R_★)². For an Earth-sized planet crossing a Sun-sized star, that dip is only 0.0084% — requiring noise-filtering algorithms and neural networks to separate real planets from stellar noise.',
      },
      {
        heading: 'AI Classification Pipelines',
        body: 'Modern pipelines (like NASA’s ExoMiner deep neural network) process TESS light curves using 1D convolutional layers to score whether a periodic dip is a true exoplanet or a binary star eclipse.',
      },
    ],
    codeTitle: 'transit_detector.py',
    codeLanguage: 'python',
    codeSnippet: `def transit_depth_percent(planet_radius_earth: float, star_radius_solar: float = 1.0):
    # 1 Solar radius ≈ 109.1 Earth radii
    ratio = planet_radius_earth / (star_radius_solar * 109.1)
    return round((ratio ** 2) * 100, 5)

print("Earth transit dip:", transit_depth_percent(1.0), "%")
print("Jupiter transit dip:", transit_depth_percent(11.2), "%")`,
    experimentPrompt:
      'Adjust the Planet Size and Sensor Noise sliders below to see why Jupiter-sized worlds are easy to spot while Earth-sized worlds require advanced noise filtering!',
  },
];
