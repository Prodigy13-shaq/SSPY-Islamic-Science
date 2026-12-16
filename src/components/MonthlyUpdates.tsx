import { useEffect, useMemo, useState } from 'react';
import {
  Calendar,
  ExternalLink,
  Image as ImageIcon,
  MapPin,
  Maximize2,
  Newspaper,
  RefreshCw,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import spotlight from '../data/monthlySpotlight.json';
import {
  ApodData,
  fetchNasaApod,
  fetchSpaceNews,
  SpaceNewsArticle,
} from '../services/spaceApis';

export function MonthlyUpdates() {
  const [apod, setApod] = useState<ApodData | null>(null);
  const [apodFallback, setApodFallback] = useState(false);
  const [news, setNews] = useState<SpaceNewsArticle[]>([]);
  const [loading, setLoading] = useState(true);
  const [newsError, setNewsError] = useState<string | null>(null);
  const [newsQuery, setNewsQuery] = useState('');
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const loadData = async () => {
    setLoading(true);
    setNewsError(null);

    const [apodRes, newsRes] = await Promise.allSettled([
      fetchNasaApod(),
      fetchSpaceNews(12),
    ]);

    if (apodRes.status === 'fulfilled') {
      setApod(apodRes.value.data);
      setApodFallback(apodRes.value.isFallback);
    }

    if (newsRes.status === 'fulfilled') {
      setNews(newsRes.value);
    } else {
      setNewsError('Unable to reach Spaceflight News API right now. Please try refreshing.');
    }

    setLoading(false);
  };

  useEffect(() => {
    loadData();
  }, []);

  const filteredNews = useMemo(() => {
    const q = newsQuery.trim().toLowerCase();
    if (!q) return news;
    return news.filter(
      (a) =>
        a.title.toLowerCase().includes(q) ||
        a.news_site.toLowerCase().includes(q) ||
        a.summary.toLowerCase().includes(q)
    );
  }, [news, newsQuery]);

  const groupedNews = useMemo(() => {
    const groups: Record<string, SpaceNewsArticle[]> = {};
    for (const article of filteredNews) {
      const date = new Date(article.published_at);
      const monthKey = isNaN(date.getTime())
        ? 'Recent Updates'
        : date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
      if (!groups[monthKey]) groups[monthKey] = [];
      groups[monthKey].push(article);
    }
    return Object.entries(groups);
  }, [filteredNews]);

  return (
    <section className="mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-6 animate-fade-up">
      {/* Club Monthly Spotlight */}
      <div className="rounded-2xl bg-gradient-to-br from-[#1A2234] via-[#1B213B] to-[#13222F] p-6 ring-1 ring-[#6C63FF]/35">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="font-mono-tech inline-flex items-center gap-1.5 rounded-full bg-[#6C63FF]/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#2EC4B6]">
              <Sparkles className="h-3.5 w-3.5" /> {spotlight.monthLabel} Club Spotlight
            </span>
            <h1 className="font-display mt-2 text-2xl font-bold text-white sm:text-3xl">
              {spotlight.featuredTheme}
            </h1>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-neutral-300">
              {spotlight.announcement}
            </p>
          </div>

          <button
            onClick={loadData}
            disabled={loading}
            className="flex items-center gap-2 rounded-xl bg-[#6C63FF] px-4 py-2 text-xs font-semibold text-[#121826] shadow-[0_0_16px_rgba(108,99,255,0.28)] transition-opacity hover:opacity-90 disabled:opacity-50 cursor-pointer"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
            Refresh Live Feeds
          </button>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="rounded-xl bg-[#121826]/90 p-4 ring-1 ring-white/10">
            <div className="font-mono-tech text-[10px] font-semibold uppercase tracking-wider text-[#2EC4B6]">
              Next Club Session
            </div>
            <h3 className="font-display mt-1 text-sm font-bold text-white">
              {spotlight.nextMeeting.title}
            </h3>
            <p className="mt-2 flex items-center gap-1.5 text-xs text-neutral-300">
              <Calendar className="h-3.5 w-3.5 text-[#2EC4B6]" />
              {spotlight.nextMeeting.date}
            </p>
            <p className="mt-1 flex items-center gap-1.5 text-xs text-neutral-400">
              <MapPin className="h-3.5 w-3.5 text-[#2EC4B6]" />
              {spotlight.nextMeeting.location}
            </p>
          </div>

          {spotlight.monthlyHighlights.map((item, idx) => (
            <div
              key={idx}
              className="rounded-xl bg-[#121826]/90 p-4 ring-1 ring-white/10"
            >
              <span className="font-mono-tech inline-block rounded-md bg-[#6C63FF]/15 px-2 py-0.5 text-[10px] font-semibold uppercase text-[#2EC4B6]">
                {item.tag}
              </span>
              <h3 className="font-display mt-1.5 text-sm font-bold text-white">
                {item.title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-neutral-300">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* NASA Astronomy Picture of the Day */}
      <div className="rounded-2xl bg-[#1A2234]/90 p-6 ring-1 ring-white/10">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <ImageIcon className="h-5 w-5 text-[#2EC4B6]" />
            <h2 className="font-display text-xl font-bold text-white">
              NASA Astronomy Picture of the Day (APOD)
            </h2>
          </div>
          {apod && (
            <span className="font-mono-tech rounded-full bg-[#121826] px-3 py-1 text-[11px] text-neutral-300">
              {apod.date}
              {apodFallback ? ' · OFFLINE ARCHIVE' : ''}
            </span>
          )}
        </div>

        {loading && !apod ? (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="h-80 rounded-xl skeleton-shimmer lg:col-span-6" />
            <div className="space-y-3 lg:col-span-6">
              <div className="h-7 w-2/3 rounded-lg skeleton-shimmer" />
              <div className="h-4 w-full rounded-lg skeleton-shimmer" />
              <div className="h-4 w-5/6 rounded-lg skeleton-shimmer" />
              <div className="h-4 w-4/6 rounded-lg skeleton-shimmer" />
            </div>
          </div>
        ) : apod ? (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="group relative overflow-hidden rounded-xl bg-[#121826] ring-1 ring-white/10 lg:col-span-6">
              {apod.media_type === 'video' ? (
                <iframe
                  src={apod.url}
                  title={apod.title}
                  className="h-80 w-full"
                  allowFullScreen
                />
              ) : (
                <>
                  <img
                    src={apod.url}
                    alt={apod.title}
                    onClick={() => setLightboxOpen(true)}
                    className="h-80 w-full cursor-zoom-in object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <button
                    onClick={() => setLightboxOpen(true)}
                    className="absolute bottom-3 right-3 flex items-center gap-1.5 rounded-lg glass-hud px-2.5 py-1 text-[11px] font-medium text-white ring-1 ring-white/20 hover:ring-[#6C63FF] cursor-pointer"
                  >
                    <Maximize2 className="h-3 w-3 text-[#2EC4B6]" /> Expand
                  </button>
                </>
              )}
            </div>
            <div className="flex flex-col justify-between lg:col-span-6">
              <div>
                <h3 className="font-display text-xl font-bold text-white">
                  {apod.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-neutral-300">
                  {apod.explanation}
                </p>
              </div>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4 text-xs text-neutral-400">
                <span>Credit: {apod.copyright ?? 'NASA Public Domain'}</span>
                {apod.hdurl && (
                  <a
                    href={apod.hdurl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-[#2EC4B6] hover:underline"
                  >
                    Open HD Image <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </div>
          </div>
        ) : null}
      </div>

      {/* Monthly Space News Feed */}
      <div className="space-y-4">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2">
            <Newspaper className="h-5 w-5 text-[#2EC4B6]" />
            <h2 className="font-display text-xl font-bold text-white">
              Monthly Space Discoveries &amp; Mission News
            </h2>
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-neutral-400" />
            <input
              type="text"
              value={newsQuery}
              onChange={(e) => setNewsQuery(e.target.value)}
              placeholder="Filter news or agency..."
              className="w-full rounded-xl bg-[#1A2234] py-1.5 pl-9 pr-3 text-xs text-white placeholder-neutral-500 ring-1 ring-white/10 focus:outline-none focus:ring-[#6C63FF]"
            />
          </div>
        </div>

        {newsError && (
          <div className="rounded-xl bg-[#1A2234] p-4 text-sm text-amber-300 ring-1 ring-amber-500/30">
            {newsError}
          </div>
        )}

        {loading && news.length === 0 ? (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="h-72 rounded-2xl skeleton-shimmer ring-1 ring-white/10"
              />
            ))}
          </div>
        ) : (
          groupedNews.map(([month, articles]) => (
            <div key={month} className="space-y-3">
              <h3 className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-[#2EC4B6]">
                {month}
              </h3>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {articles.map((article) => (
                  <a
                    key={article.id}
                    href={article.url}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex flex-col overflow-hidden rounded-2xl bg-[#1A2234]/90 ring-1 ring-white/10 transition-all duration-200 hover:-translate-y-0.5 hover:ring-[#6C63FF]"
                  >
                    <div className="h-44 overflow-hidden bg-[#121826]">
                      <img
                        src={article.image_url}
                        alt={article.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="flex flex-1 flex-col justify-between p-4">
                      <div>
                        <div className="font-mono-tech flex items-center justify-between text-[10px] text-neutral-400">
                          <span className="font-semibold uppercase text-[#2EC4B6]">
                            {article.news_site}
                          </span>
                          <span>
                            {new Date(article.published_at).toLocaleDateString()}
                          </span>
                        </div>
                        <h4 className="font-display mt-1.5 line-clamp-2 text-sm font-bold text-white group-hover:text-[#2EC4B6]">
                          {article.title}
                        </h4>
                        <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-neutral-300">
                          {article.summary}
                        </p>
                      </div>
                      <div className="mt-3 flex items-center gap-1 text-xs font-semibold text-[#2EC4B6]">
                        Read full report <ExternalLink className="h-3 w-3" />
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          ))
        )}
      </div>

      {/* APOD Fullscreen Lightbox Modal */}
      {lightboxOpen && apod && apod.media_type === 'image' && (
        <div
          onClick={() => setLightboxOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[92vh] max-w-5xl overflow-hidden rounded-2xl bg-[#121826] ring-1 ring-white/20"
          >
            <button
              onClick={() => setLightboxOpen(false)}
              className="absolute right-3 top-3 z-10 rounded-full bg-black/70 p-2 text-white hover:bg-[#6C63FF] hover:text-black cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
            <img
              src={apod.hdurl ?? apod.url}
              alt={apod.title}
              className="max-h-[80vh] w-full object-contain"
            />
            <div className="border-t border-white/10 p-4">
              <div className="font-display text-base font-bold text-white">{apod.title}</div>
              <div className="mt-1 text-xs text-neutral-400">
                {apod.date} · {apod.copyright ?? 'NASA Public Domain'}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
