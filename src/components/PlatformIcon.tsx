import type { PlatformId } from '../types/video';
import { getPlatformMeta } from '../utils/urlParser';

interface PlatformIconProps {
  platform: PlatformId;
  className?: string;
}

export function PlatformIcon({ platform, className = 'w-5 h-5' }: PlatformIconProps) {
  switch (platform) {
    case 'youtube':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
          <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'tiktok':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
        </svg>
      );
    case 'instagram':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </svg>
      );
    case 'facebook':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
        </svg>
      );
    case 'twitter':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M4 4l11.733 16h4.267l-11.733 -16z" />
          <path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772" />
        </svg>
      );
    case 'pinterest':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="10" />
          <path d="M8 20l4-9" />
          <path d="M10.7 14c.437 1.263 1.43 2 2.55 2c2.071 0 3.75-1.554 3.75-4a5 5 0 1 0-9.7 1.7" />
        </svg>
      );
    case 'snapchat':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 3c-3.3 0-5.5 2.4-5.5 5.5 0 1.4.4 2.8.4 3.6 0 .8-1.4 1.3-2.1 1.6-.4.2-.6.6-.4 1 .3.6 1.3.9 2.2 1.2.4.1.6.5.5.9-.3.8-.8 1.5-1.5 1.9-.4.3-.3.9.2 1.1 1.3.5 2.7.5 3.6.9.8.4 1.6.9 2.6.9s1.8-.5 2.6-.9c.9-.4 2.3-.4 3.6-.9.5-.2.6-.8.2-1.1-.7-.4-1.2-1.1-1.5-1.9-.1-.4.1-.8.5-.9.9-.3 1.9-.6 2.2-1.2.2-.4 0-.8-.4-1-.7-.3-2.1-.8-2.1-1.6 0-.8.4-2.2.4-3.6C17.5 5.4 15.3 3 12 3z" />
        </svg>
      );
    case 'reddit':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="14" r="7" />
          <path d="M12 7V4l3-1" />
          <circle cx="16.5" cy="3.5" r="1" />
          <circle cx="9.5" cy="13" r="1" fill="currentColor" />
          <circle cx="14.5" cy="13" r="1" fill="currentColor" />
          <path d="M9.5 16.5c1.5 1 3.5 1 5 0" />
        </svg>
      );
    case 'vimeo':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M3 8.5c1.5-2.5 3.8-4 5.5-3.5 1.7.5 2 3.2 2.5 6 .5 2.5 1 4.2 1.8 4.2.8 0 2.3-2 3-3.5.7-1.5.2-2.8-1.5-2.5 1.2-3.5 4.2-4.8 5.7-3.2 1.5 1.6.5 5.8-2.2 9.8-2.7 4-5.2 5.2-7.2 5.2-2 0-3.2-1.8-4.1-5.2L5 10.5C4.5 9 3.8 8.8 3 8.5z" />
        </svg>
      );
  }
}

interface VideoThumbnailArtworkProps {
  platform: PlatformId;
  title: string;
}

export function VideoThumbnailArtwork({ platform, title }: VideoThumbnailArtworkProps) {
  const meta = getPlatformMeta(platform);

  return (
    <div
      className="relative w-full h-full overflow-hidden bg-slate-900 select-none"
      role="img"
      aria-label={`معاينة الفيديو: ${title}`}
    >
      {/* Dynamic platform atmospheric gradient */}
      <div
        className="absolute inset-0 opacity-90"
        style={{
          background: `radial-gradient(circle at 20% 20%, ${meta.accentHex}44 0%, transparent 55%), radial-gradient(circle at 85% 75%, #6366F155 0%, transparent 55%), linear-gradient(135deg, #0D1324 0%, #151E36 52%, #0A0E17 100%)`,
        }}
      />

      {/* Subtle architectural perspective grid */}
      <svg
        className="absolute inset-0 w-full h-full opacity-20"
        viewBox="0 0 640 360"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <pattern id={`grid-${platform}`} width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" stroke="#94A3B8" strokeWidth="0.6" strokeOpacity="0.45" />
          </pattern>
        </defs>
        <rect width="640" height="360" fill={`url(#grid-${platform})`} />
        <circle cx="320" cy="180" r="105" stroke={meta.accentHex} strokeOpacity="0.35" strokeWidth="1.5" />
        <circle cx="320" cy="180" r="145" stroke="#06B6D4" strokeOpacity="0.2" strokeWidth="1" strokeDasharray="6 6" />
      </svg>

      {/* Center cinematic play frame */}
      <div className="absolute inset-0 flex flex-col items-center justify-center p-4">
        <div className="w-14 h-14 rounded-full bg-white/15 backdrop-blur-md border border-white/25 flex items-center justify-center shadow-xl">
          <svg className="w-6 h-6 text-white translate-x-[-1px]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <polygon points="6 4 20 12 6 20 6 4" />
          </svg>
        </div>
        {/* Subtle audio/video waveform bars */}
        <div className="mt-4 flex items-end gap-1 h-5 opacity-80" aria-hidden="true">
          {[35, 65, 90, 50, 80, 100, 60, 75, 45, 85, 55, 40].map((heightPct, idx) => (
            <span
              key={idx}
              className="w-1 rounded-full bg-gradient-to-t from-indigo-400 to-cyan-300"
              style={{ height: `${heightPct}%` }}
            />
          ))}
        </div>
      </div>

      {/* Measured contrast scrim at bottom & top for overlaid badges */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/35"
        aria-hidden="true"
      />
    </div>
  );
}
