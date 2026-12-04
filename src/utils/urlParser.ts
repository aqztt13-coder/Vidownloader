import type { PlatformId, PlatformMeta } from '../types/video';

export const SUPPORTED_PLATFORMS: PlatformMeta[] = [
  {
    id: 'youtube',
    name: 'YouTube',
    arLabel: 'فيديوهات وشورتس حتى 4K',
    accentHex: '#EF4444',
    supportsNoWatermark: false,
    sampleUrl: 'https://www.youtube.com/watch?v=aqz-KE-bpKQ',
    domains: ['youtube.com', 'youtu.be', 'music.youtube.com'],
  },
  {
    id: 'tiktok',
    name: 'TikTok',
    arLabel: 'بدون علامة مائية وبأعلى دقة',
    accentHex: '#06B6D4',
    supportsNoWatermark: true,
    sampleUrl: 'https://www.tiktok.com/@tech_creators/video/7349182045123456789',
    domains: ['tiktok.com', 'vm.tiktok.com', 'vt.tiktok.com'],
  },
  {
    id: 'instagram',
    name: 'Instagram',
    arLabel: 'ريلز وستوري ومنشورات الفيديو',
    accentHex: '#EC4899',
    supportsNoWatermark: true,
    sampleUrl: 'https://www.instagram.com/reel/C9xK2mQpL8z/',
    domains: ['instagram.com', 'instagr.am'],
  },
  {
    id: 'facebook',
    name: 'Facebook',
    arLabel: 'مقاطع الفيديو والريلز بدقة HD',
    accentHex: '#3B82F6',
    supportsNoWatermark: false,
    sampleUrl: 'https://www.facebook.com/watch/?v=10158923456789012',
    domains: ['facebook.com', 'fb.watch', 'fb.com'],
  },
  {
    id: 'twitter',
    name: 'X (Twitter)',
    arLabel: 'تغريدات الفيديو وصور GIF',
    accentHex: '#94A3B8',
    supportsNoWatermark: false,
    sampleUrl: 'https://x.com/i/status/1842951029384756123',
    domains: ['x.com', 'twitter.com', 't.co'],
  },
  {
    id: 'pinterest',
    name: 'Pinterest',
    arLabel: 'مقاطع الدبابيس الإبداعية MP4',
    accentHex: '#E11D48',
    supportsNoWatermark: false,
    sampleUrl: 'https://www.pinterest.com/pin/928471029384756/',
    domains: ['pinterest.com', 'pin.it'],
  },
  {
    id: 'snapchat',
    name: 'Snapchat',
    arLabel: 'مقاطع Spotlight والقصص العامة',
    accentHex: '#EAB308',
    supportsNoWatermark: true,
    sampleUrl: 'https://www.snapchat.com/spotlight/W7_EDlXWTBiXAEEniNoMPwAAY',
    domains: ['snapchat.com', 'story.snapchat.com'],
  },
  {
    id: 'reddit',
    name: 'Reddit',
    arLabel: 'مقاطع الفيديو المدمجة مع الصوت',
    accentHex: '#F97316',
    supportsNoWatermark: false,
    sampleUrl: 'https://www.reddit.com/r/technology/comments/1abc23/demo_video/',
    domains: ['reddit.com', 'redd.it', 'v.redd.it'],
  },
  {
    id: 'vimeo',
    name: 'Vimeo',
    arLabel: 'أفلام قصيرة ومحتوى احترافي 4K',
    accentHex: '#0EA5E9',
    supportsNoWatermark: false,
    sampleUrl: 'https://vimeo.com/76979871',
    domains: ['vimeo.com', 'player.vimeo.com'],
  },
];

export interface UrlValidationResult {
  isValid: boolean;
  normalizedUrl: string;
  platform: PlatformId | null;
  errorMessage: string | null;
}

function normalizeCandidateUrl(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return '';
  if (/^https?:\/\//i.test(trimmed)) {
    return trimmed;
  }
  if (/^[a-z0-9.-]+\.[a-z]{2,}(\/|$)/i.test(trimmed)) {
    return `https://${trimmed}`;
  }
  return trimmed;
}

export function detectPlatformFromUrl(rawUrl: string): PlatformId | null {
  const candidate = normalizeCandidateUrl(rawUrl);
  if (!candidate) return null;

  try {
    const parsed = new URL(candidate);
    const host = parsed.hostname.toLowerCase().replace(/^www\./, '').replace(/^m\./, '');
    for (const platform of SUPPORTED_PLATFORMS) {
      for (const domain of platform.domains) {
        if (host === domain || host.endsWith(`.${domain}`)) {
          return platform.id;
        }
      }
    }
    return null;
  } catch {
    return null;
  }
}

export function validateVideoUrl(rawUrl: string): UrlValidationResult {
  const trimmed = rawUrl.trim();
  if (!trimmed) {
    return {
      isValid: false,
      normalizedUrl: '',
      platform: null,
      errorMessage: 'يرجى لصق رابط الفيديو أولاً قبل الضغط على زر التحميل.',
    };
  }

  const normalized = normalizeCandidateUrl(trimmed);
  let parsed: URL;
  try {
    parsed = new URL(normalized);
  } catch {
    return {
      isValid: false,
      normalizedUrl: normalized,
      platform: null,
      errorMessage: 'الرابط المدخل غير صالح. تأكد من نسخ الرابط كاملاً (يبدأ بـ https://).',
    };
  }

  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
    return {
      isValid: false,
      normalizedUrl: normalized,
      platform: null,
      errorMessage: 'يجب أن يبدأ الرابط ببروتوكول https:// أو http://.',
    };
  }

  const host = parsed.hostname.toLowerCase();
  if (!host.includes('.') || host.startsWith('.') || host.endsWith('.')) {
    return {
      isValid: false,
      normalizedUrl: normalized,
      platform: null,
      errorMessage: 'صيغة اسم النطاق في الرابط غير صحيحة. يرجى التحقق من الرابط.',
    };
  }

  const platform = detectPlatformFromUrl(normalized);
  if (!platform) {
    return {
      isValid: false,
      normalizedUrl: normalized,
      platform: null,
      errorMessage:
        'هذه المنصة غير مدعومة حالياً. جرّب رابطاً من YouTube أو TikTok أو Instagram أو Facebook أو X أو Pinterest أو Snapchat أو Reddit أو Vimeo.',
    };
  }

  return {
    isValid: true,
    normalizedUrl: parsed.toString(),
    platform,
    errorMessage: null,
  };
}

export function getPlatformMeta(platformId: PlatformId): PlatformMeta {
  return SUPPORTED_PLATFORMS.find((p) => p.id === platformId) ?? SUPPORTED_PLATFORMS[0];
}

export function sanitizeDownloadFilename(title: string, quality: string, ext: 'MP4' | 'MP3'): string {
  const cleaned = title
    .replace(/[\\/:*?"<>|؟]/g, '')
    .trim()
    .replace(/\s+/g, '_')
    .slice(0, 48);
  const safeBase = cleaned || 'vidownloader_media';
  const safeQuality = quality.replace(/\s+/g, '');
  return `${safeBase}_${safeQuality}.${ext.toLowerCase()}`;
}
