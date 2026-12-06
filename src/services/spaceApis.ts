export interface ApodData {
  title: string;
  date: string;
  explanation: string;
  url: string;
  hdurl?: string;
  media_type: 'image' | 'video';
  copyright?: string;
}

export interface SpaceNewsArticle {
  id: number;
  title: string;
  url: string;
  image_url: string;
  news_site: string;
  summary: string;
  published_at: string;
}

export interface QuranAyahResponse {
  arabic: string;
  english: string;
  surahEnglishName: string;
  surahArabicName: string;
}

const NASA_API_KEY = import.meta.env.VITE_NASA_API_KEY || 'DEMO_KEY';

const APOD_FALLBACK: ApodData = {
  title: 'The Pillars of Creation in Infrared (JWST)',
  date: 'Featured Archive',
  explanation:
    'Captured by NASA’s James Webb Space Telescope, towering pillars of interstellar gas and dust in the Eagle Nebula glow with newly formed stars emerging from cosmic dust.',
  url: 'https://images-assets.nasa.gov/image/GSFC_20221019_JWST_e000181/GSFC_20221019_JWST_e000181~medium.jpg',
  hdurl:
    'https://images-assets.nasa.gov/image/GSFC_20221019_JWST_e000181/GSFC_20221019_JWST_e000181~orig.jpg',
  media_type: 'image',
  copyright: 'NASA, ESA, CSA, STScI',
};

export async function fetchNasaApod(): Promise<{ data: ApodData; isFallback: boolean }> {
  try {
    const res = await fetch(
      `https://api.nasa.gov/planetary/apod?api_key=${encodeURIComponent(NASA_API_KEY)}`
    );
    if (!res.ok) throw new Error(`APOD HTTP ${res.status}`);
    const data: ApodData = await res.json();
    return { data, isFallback: false };
  } catch {
    return { data: APOD_FALLBACK, isFallback: true };
  }
}

export async function fetchSpaceNews(limit = 12): Promise<SpaceNewsArticle[]> {
  const res = await fetch(
    `https://api.spaceflightnewsapi.net/v4/articles/?limit=${limit}&ordering=-published_at`
  );
  if (!res.ok) throw new Error(`Spaceflight News HTTP ${res.status}`);
  const json = await res.json();
  return json.results ?? [];
}

export async function fetchNasaImageUrl(query: string): Promise<string | null> {
  try {
    const res = await fetch(
      `https://images-api.nasa.gov/search?q=${encodeURIComponent(query)}&media_type=image&page_size=1`
    );
    if (!res.ok) return null;
    const json = await res.json();
    const item = json?.collection?.items?.[0];
    return item?.links?.[0]?.href ?? null;
  } catch {
    return null;
  }
}

export async function fetchVerifiedAyah(
  surah: number,
  ayah: number
): Promise<QuranAyahResponse | null> {
  try {
    const res = await fetch(
      `https://api.alquran.cloud/v1/ayah/${surah}:${ayah}/editions/quran-uthmani,en.sahih`
    );
    if (!res.ok) return null;
    const json = await res.json();
    const editions = json?.data;
    if (!Array.isArray(editions) || editions.length < 2) return null;
    return {
      arabic: editions[0].text,
      english: editions[1].text,
      surahEnglishName: editions[0].surah?.englishName ?? '',
      surahArabicName: editions[0].surah?.name ?? '',
    };
  } catch {
    return null;
  }
}
