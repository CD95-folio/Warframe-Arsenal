import React, { useEffect, useState } from 'react';
import { ExternalLink, Play } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import {
  formatVideoDisplayUrl,
  getYouTubeThumbnailUrl,
  isYouTubeUrl,
} from '../utils/videoUtils';

export const YouTubeLogoIcon: React.FC<{ className?: string }> = ({
  className = 'w-5 h-3.5',
}) => (
  <svg
    viewBox="0 0 28 20"
    className={`shrink-0 ${className}`}
    aria-hidden="true"
    focusable="false"
  >
    <rect x="0" y="0" width="28" height="20" rx="5.5" fill="#FF0000" />
    <polygon points="11.2,5.6 19.6,10 11.2,14.4" fill="#FFFFFF" />
  </svg>
);

interface VideoReferenceCardProps {
  videoUrl: string;
  title: string;
  author?: string;
  isLightTheme?: boolean;
  variant?: 'hero' | 'banner';
}

export const VideoReferenceCard: React.FC<VideoReferenceCardProps> = ({
  videoUrl,
  title,
  author,
  isLightTheme = false,
  variant = 'hero',
}) => {
  const { tr } = useLanguage();
  const [thumbFailed, setThumbFailed] = useState(false);

  const thumbUrl = getYouTubeThumbnailUrl(videoUrl, 'hqdefault');
  const displayUrl = formatVideoDisplayUrl(videoUrl);
  const youtubeSource = isYouTubeUrl(videoUrl);

  useEffect(() => {
    setThumbFailed(false);
  }, [videoUrl]);

  if (variant === 'banner') {
    return (
      <a
        href={videoUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${tr('video.sourceLinkAria')}: ${title}`}
        data-testid="video-reference-banner"
        className={`group flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3 rounded-xl border-2 transition-all duration-200 hover:-translate-y-0.5 ${
          isLightTheme
            ? 'bg-gradient-to-r from-white via-rose-50/40 to-amber-50/50 border-[#b48324]/80 hover:border-red-600 shadow-sm'
            : 'bg-gradient-to-r from-[#0c121e] via-[#130d16] to-[#0b111c] border-[#c5a059]/60 hover:border-red-500 shadow-[0_4px_20px_rgba(0,0,0,0.45)]'
        }`}
      >
        <div className="flex items-center gap-3 min-w-0">
          <div className="relative w-24 aspect-video rounded-lg overflow-hidden border border-[#c5a059]/70 bg-[#05080f] shrink-0 flex items-center justify-center">
            {thumbUrl && !thumbFailed ? (
              <img
                src={thumbUrl}
                alt={title}
                onError={() => setThumbFailed(true)}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                referrerPolicy="no-referrer"
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-[#1f0a12] via-[#101827] to-[#070b12]" />
            )}
            <div className="absolute inset-0 bg-black/35 group-hover:bg-black/15 transition-colors flex items-center justify-center">
              {youtubeSource ? (
                <YouTubeLogoIcon className="w-8 h-5 drop-shadow-[0_2px_6px_rgba(0,0,0,0.85)] group-hover:scale-110 transition-transform" />
              ) : (
                <div className="w-7 h-7 rounded-full bg-red-600 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                  <Play className="w-3.5 h-3.5 text-white fill-white ml-0.5" />
                </div>
              )}
            </div>
          </div>

          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-1.5 mb-0.5">
              {youtubeSource && <YouTubeLogoIcon className="w-4 h-3" />}
              <span
                className={`text-[10px] font-chakra font-black uppercase tracking-wider ${
                  isLightTheme ? 'text-red-700' : 'text-red-400'
                }`}
              >
                {tr('video.badge')}
              </span>
              {author && (
                <span
                  className={`text-[10px] font-mono font-bold px-1.5 py-0.2 rounded border ${
                    isLightTheme
                      ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                      : 'bg-emerald-950/50 text-[#00ff88] border-emerald-500/35'
                  }`}
                >
                  {author}
                </span>
              )}
            </div>
            <div
              className={`text-xs font-chakra font-bold truncate ${
                isLightTheme ? 'text-slate-900' : 'text-white'
              }`}
            >
              {title}
            </div>
            <div
              className={`flex items-center gap-1 text-[11px] font-mono truncate mt-0.5 group-hover:underline ${
                isLightTheme ? 'text-sky-800' : 'text-[#00e5ff]'
              }`}
            >
              <Play className="w-3 h-3 shrink-0 fill-current" />
              <span className="truncate">{displayUrl}</span>
            </div>
          </div>
        </div>

        <span className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-gradient-to-r from-red-600 to-rose-700 group-hover:from-red-500 group-hover:to-rose-600 text-white font-chakra font-bold text-[11px] uppercase tracking-wider shrink-0 shadow">
          <Play className="w-3.5 h-3.5 fill-current" />
          <span>{tr('video.watchCta')}</span>
          <ExternalLink className="w-3 h-3 opacity-85" />
        </span>
      </a>
    );
  }

  return (
    <a
      href={videoUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${tr('video.sourceLinkAria')}: ${title}`}
      data-testid="video-reference-hero-card"
      className={`group block w-full lg:w-[445px] xl:w-[475px] shrink-0 rounded-2xl border-2 p-3.5 transition-all duration-200 hover:-translate-y-0.5 ${
        isLightTheme
          ? 'bg-white border-[#b48324] hover:border-red-600 shadow-md shadow-amber-900/10'
          : 'bg-gradient-to-br from-[#0b1220] via-[#090e18] to-[#160b12] border-[#c5a059]/80 hover:border-red-500 shadow-[0_0_25px_rgba(0,0,0,0.6)]'
      }`}
    >
      {/* Top Meta Row: YouTube Logo + Official Reference Label */}
      <div className="flex items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-current/10">
        <div className="flex items-center gap-2 min-w-0">
          <YouTubeLogoIcon className="w-6 h-4" />
          <span
            className={`text-[11px] font-chakra font-black uppercase tracking-widest truncate ${
              isLightTheme ? 'text-slate-800' : 'text-[#ffd54f]'
            }`}
          >
            {tr('app.officialVideoRef')}
          </span>
        </div>

        {author && (
          <span
            className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded border shrink-0 ${
              isLightTheme
                ? 'bg-emerald-50 text-emerald-900 border-emerald-300'
                : 'bg-emerald-950/60 text-[#00ff88] border-emerald-500/40'
            }`}
          >
            {author}
          </span>
        )}
      </div>

      {/* Main Content: 16:9 Thumbnail Preview + Title, URL & Watch CTA */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
        <div className="relative w-full sm:w-40 aspect-video rounded-xl overflow-hidden border border-[#c5a059]/75 bg-[#05080f] shrink-0 shadow-inner flex items-center justify-center">
          {thumbUrl && !thumbFailed ? (
            <img
              src={thumbUrl}
              alt={title}
              onError={() => setThumbFailed(true)}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              referrerPolicy="no-referrer"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-[#230912] via-[#11192b] to-[#070b12]" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-transparent group-hover:via-black/10 transition-colors flex items-center justify-center">
            <div className="flex items-center justify-center rounded-xl bg-black/55 backdrop-blur-[1px] p-1.5 border border-white/25 group-hover:scale-110 transition-transform">
              {youtubeSource ? (
                <YouTubeLogoIcon className="w-9 h-6" />
              ) : (
                <Play className="w-5 h-5 text-white fill-white" />
              )}
            </div>
          </div>
          <span className="absolute bottom-1.5 right-1.5 px-1.5 py-0.5 rounded bg-black/80 text-[9px] font-mono font-bold text-white border border-white/20">
            HD
          </span>
        </div>

        <div className="flex-1 min-w-0 flex flex-col justify-between gap-2">
          <div>
            <div
              className={`font-chakra font-extrabold text-sm sm:text-[15px] leading-snug line-clamp-2 ${
                isLightTheme ? 'text-slate-900' : 'text-white'
              }`}
            >
              {title}
            </div>

            <div
              className={`flex items-center gap-1.5 text-xs font-mono font-bold mt-1 group-hover:underline ${
                isLightTheme ? 'text-sky-800 group-hover:text-sky-950' : 'text-[#00e5ff]'
              }`}
            >
              <Play className="w-3 h-3 shrink-0 text-red-500 fill-red-500" />
              <span className="truncate">{displayUrl}</span>
            </div>
          </div>

          <div className="flex items-center justify-between gap-2 pt-0.5">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gradient-to-r from-red-600 to-rose-700 group-hover:from-red-500 group-hover:to-rose-600 text-white font-chakra font-bold text-xs uppercase tracking-wider shadow-sm transition-all">
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>{tr('video.watchOnYoutube')}</span>
              <ExternalLink className="w-3 h-3 opacity-90" />
            </span>
          </div>
        </div>
      </div>
    </a>
  );
};
