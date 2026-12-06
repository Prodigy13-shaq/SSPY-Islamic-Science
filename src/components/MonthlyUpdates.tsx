import { useEffect, useMemo, useState } from 'react';
import {
  Calendar,
  ExternalLink,
  Image as ImageIcon,
  MapPin,
  Newspaper,
  RefreshCw,
  Sparkles,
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

  const groupedNews = useMemo(() => {
    const groups: Record<string, SpaceNewsArticle[]> = {};
    for (const article of news) {
      const date = new Date(article.published_at);
      const monthKey = isNaN(date.getTime())
        ? 'Recent Updates'
        : date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
      if (!groups[monthKey]) groups[monthKey] = [];
      groups[monthKey].push(article);
    }
    return Object.entries(groups);
  }, [news]);

  return (
    <section className="mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-6">
      {/* Club Monthly Spotlight */}
      <div className="rounded-2xl bg-gradient-to-br from-[#2B2B2B] to-[#202923] p-6 ring-1 ring-[#25D162]/30">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#25D162]/15 px-3 py-1 text-xs font-semibold text-[#25D162]">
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
            className="flex items-center gap-2 rounded-xl bg-[#25D162] px-4 py-2 text-xs font-semibold text-[#1D1D1D] transition-opacity hover:opacity-90 disabled:opacity-50 cursor-pointer"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
            Refresh Live Feeds
          </button>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="rounded-xl bg-[#1D1D1D]/90 p-4 ring-1 ring-white/10">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-[#25D162]">
              Next Club Session
            </div>
            <h3 className="font-display mt-1 text-sm font-bold text-white">
              {spotlight.nextMeeting.title}
            </h3>
            <p className="mt-2 flex items-center gap-1.5 text-xs text-neutral-300">
              <Calendar className="h-3.5 w-3.5 text-[#25D162]" />
              {spotlight.nextMeeting.date}
            </p>
            <p className="mt-1 flex items-center gap-1.5 text-xs text-neutral-400">
              <MapPin className="h-3.5 w-3.5 text-[#25D162]" />
              {spotlight.nextMeeting.location}
            </p>
          </div>

          {spotlight.monthlyHighlights.map((item, idx) => (
            <div
              key={idx}
              className="rounded-xl bg-[#1D1D1D]/90 p-4 ring-1 ring-white/10"
            >
              <span className="inline-block rounded-md bg-[#25D162]/15 px-2 py-0.5 text-[10px] font-semibold text-[#25D162]">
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
      <div className="rounded-2xl bg-[#2B2B2B] p-6 ring-1 ring-white/10">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <ImageIcon className="h-5 w-5 text-[#25D162]" />
            <h2 className="font-display text-xl font-bold text-white">
              NASA Astronomy Picture of the Day (APOD)
            </h2>
          </div>
          {apod && (
            <span className="rounded-full bg-[#1D1D1D] px-3 py-1 text-xs text-neutral-300">
              {apod.date}
              {apodFallback ? ' (Offline Archive)' : ''}
            </span>
          )}
        </div>

        {apod ? (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="overflow-hidden rounded-xl bg-[#1D1D1D] ring-1 ring-white/10 lg:col-span-6">
              {apod.media_type === 'video' ? (
                <iframe
                  src={apod.url}
                  title={apod.title}
                  className="h-80 w-full"
                  allowFullScreen
                />
              ) : (
                <img
                  src={apod.url}
                  alt={apod.title}
                  className="h-80 w-full object-cover"
                />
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
                    className="inline-flex items-center gap-1 font-semibold text-[#25D162] hover:underline"
                  >
                    Open HD Image <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </div>
          </div>
        ) : (
          <div className="py-12 text-center text-sm text-neutral-400">
            Loading NASA APOD...
          </div>
        )}
      </div>

      {/* Monthly Space News Feed */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <Newspaper className="h-5 w-5 text-[#25D162]" />
          <h2 className="font-display text-xl font-bold text-white">
            Monthly Space Discoveries &amp; Mission News
          </h2>
        </div>

        {newsError && (
          <div className="rounded-xl bg-[#2B2B2B] p-4 text-sm text-amber-300 ring-1 ring-amber-500/30">
            {newsError}
          </div>
        )}

        {groupedNews.map(([month, articles]) => (
          <div key={month} className="space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#25D162]">
              {month}
            </h3>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {articles.map((article) => (
                <a
                  key={article.id}
                  href={article.url}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex flex-col overflow-hidden rounded-2xl bg-[#2B2B2B] ring-1 ring-white/10 transition-all hover:ring-[#25D162]"
                >
                  <div className="h-44 overflow-hidden bg-[#1D1D1D]">
                    <img
                      src={article.image_url}
                      alt={article.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-4">
                    <div>
                      <div className="flex items-center justify-between text-[11px] text-neutral-400">
                        <span className="font-semibold text-[#25D162]">
                          {article.news_site}
                        </span>
                        <span>
                          {new Date(article.published_at).toLocaleDateString()}
                        </span>
                      </div>
                      <h4 className="font-display mt-1.5 line-clamp-2 text-sm font-bold text-white group-hover:text-[#25D162]">
                        {article.title}
                      </h4>
                      <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-neutral-300">
                        {article.summary}
                      </p>
                    </div>
                    <div className="mt-3 flex items-center gap-1 text-xs font-semibold text-[#25D162]">
                      Read full report <ExternalLink className="h-3 w-3" />
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
