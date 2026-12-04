import type { PlatformId, VideoFormatOption, VideoInfo } from '../types/video';
import { getPlatformMeta, sanitizeDownloadFilename, validateVideoUrl } from '../utils/urlParser';

/**
 * Configurable backend API URL (e.g. FastAPI + yt-dlp server).
 * Set VITE_API_BASE_URL in .env to connect to a live backend.
 * When empty, realistic Demo/Mock Mode runs automatically.
 */
export const API_BASE_URL: string = (import.meta.env?.VITE_API_BASE_URL as string | undefined)?.trim() || '';

export const isDemoMode = (): boolean => API_BASE_URL.length === 0;

function getNormalizedApiBase(): string {
  if (API_BASE_URL === '.') {
    return '';
  }
  return API_BASE_URL.replace(/\/$/, '');
}

interface DemoTemplate {
  title: string;
  author: string;
  duration: string;
  publishedAt: string;
}

const DEMO_TEMPLATES: Record<PlatformId, DemoTemplate> = {
  youtube: {
    title: 'مراجعة شاملة لأحدث تقنيات الذكاء الاصطناعي وصناعة المحتوى بدقة 4K',
    author: 'قناة التقنية العربية · TechArabic',
    duration: '08:42',
    publishedAt: 'منذ يومين',
  },
  tiktok: {
    title: 'خدعة تصوير سينمائية بالهاتف ستغيّر جودة مقاطعك بالكامل',
    author: '@creative_studio_ar',
    duration: '00:54',
    publishedAt: 'منذ 5 ساعات',
  },
  instagram: {
    title: 'جولة سريعة داخل استوديو التصميم الحديث وتنظيم مساحة العمل',
    author: '@minimal.workspaces',
    duration: '01:18',
    publishedAt: 'منذ 12 ساعة',
  },
  facebook: {
    title: 'ملخص أبرز لحظات النهائي والأهداف الكاملة بتعليق عربي',
    author: 'شبكة الرياضة المباشرة',
    duration: '05:27',
    publishedAt: 'منذ 3 أيام',
  },
  twitter: {
    title: 'مقطع توضيحي: كيف تعمل خوارزميات ضغط الفيديو الحديثة؟',
    author: '@dev_insights_ar',
    duration: '02:14',
    publishedAt: 'منذ 8 ساعات',
  },
  pinterest: {
    title: 'أفكار إبداعية لتصميم واجهات المستخدم بأسلوب الزجاجية الحديثة',
    author: 'UI Craft Gallery',
    duration: '00:36',
    publishedAt: 'منذ أسبوع',
  },
  snapchat: {
    title: 'لقطات مذهلة من جبال الألب وقت الشروق بدقة عالية',
    author: 'رحلات حول العالم',
    duration: '00:45',
    publishedAt: 'منذ 18 ساعة',
  },
  reddit: {
    title: 'تجربة عملية: بناء لوحة مفاتيح ميكانيكية مخصصة من الصفر',
    author: 'r/MechanicalKeyboards',
    duration: '03:09',
    publishedAt: 'منذ 4 أيام',
  },
  vimeo: {
    title: 'فيلم وثائقي قصير: إيقاع المدن ليلاً بعدسة سينمائية 4K',
    author: 'Horizon Films',
    duration: '06:51',
    publishedAt: 'منذ أسبوعين',
  },
};

function hashSeed(input: string): number {
  let hash = 0;
  for (let i = 0; i < input.length; i += 1) {
    hash = (hash * 31 + input.charCodeAt(i)) >>> 0;
  }
  return hash;
}

function buildMockFormats(platform: PlatformId, seed: number): {
  videoFormats: VideoFormatOption[];
  audioFormats: VideoFormatOption[];
} {
  const meta = getPlatformMeta(platform);
  const noWatermark = meta.supportsNoWatermark;
  const factor = 0.85 + ((seed % 35) / 100);

  const mb = (base: number) => Math.max(2, Math.round(base * factor));

  const videoFormats: VideoFormatOption[] = [
    {
      id: `${platform}-4k`,
      kind: 'video',
      qualityLabel: '4K Ultra HD',
      resolutionTag: '2160p',
      ext: 'MP4',
      sizeLabel: `${mb(148)} MB`,
      sizeBytes: mb(148) * 1024 * 1024,
      noWatermark,
      recommended: true,
    },
    {
      id: `${platform}-1080p`,
      kind: 'video',
      qualityLabel: '1080p Full HD',
      resolutionTag: '1080p',
      ext: 'MP4',
      sizeLabel: `${mb(54)} MB`,
      sizeBytes: mb(54) * 1024 * 1024,
      noWatermark,
      recommended: !noWatermark ? false : true,
    },
    {
      id: `${platform}-720p`,
      kind: 'video',
      qualityLabel: '720p HD',
      resolutionTag: '720p',
      ext: 'MP4',
      sizeLabel: `${mb(28)} MB`,
      sizeBytes: mb(28) * 1024 * 1024,
      noWatermark,
    },
    {
      id: `${platform}-480p`,
      kind: 'video',
      qualityLabel: '480p SD',
      resolutionTag: '480p',
      ext: 'MP4',
      sizeLabel: `${mb(16)} MB`,
      sizeBytes: mb(16) * 1024 * 1024,
      noWatermark,
    },
    {
      id: `${platform}-360p`,
      kind: 'video',
      qualityLabel: '360p Compact',
      resolutionTag: '360p',
      ext: 'MP4',
      sizeLabel: `${mb(9)} MB`,
      sizeBytes: mb(9) * 1024 * 1024,
      noWatermark,
    },
  ];

  const audioFormats: VideoFormatOption[] = [
    {
      id: `${platform}-mp3-320`,
      kind: 'audio',
      qualityLabel: '320kbps Studio',
      resolutionTag: '320kbps',
      ext: 'MP3',
      sizeLabel: `${(9.4 * factor).toFixed(1)} MB`,
      sizeBytes: Math.round(9.4 * factor * 1024 * 1024),
      noWatermark: true,
      recommended: true,
    },
    {
      id: `${platform}-mp3-192`,
      kind: 'audio',
      qualityLabel: '192kbps High',
      resolutionTag: '192kbps',
      ext: 'MP3',
      sizeLabel: `${(5.8 * factor).toFixed(1)} MB`,
      sizeBytes: Math.round(5.8 * factor * 1024 * 1024),
      noWatermark: true,
    },
    {
      id: `${platform}-mp3-128`,
      kind: 'audio',
      qualityLabel: '128kbps Standard',
      resolutionTag: '128kbps',
      ext: 'MP3',
      sizeLabel: `${(3.9 * factor).toFixed(1)} MB`,
      sizeBytes: Math.round(3.9 * factor * 1024 * 1024),
      noWatermark: true,
    },
  ];

  return { videoFormats, audioFormats };
}

export async function fetchVideoInfo(rawUrl: string): Promise<VideoInfo> {
  const validation = validateVideoUrl(rawUrl);
  if (!validation.isValid || !validation.platform) {
    throw new Error(validation.errorMessage || 'الرابط غير صالح.');
  }

  if (!isDemoMode()) {
    const response = await fetch(`${getNormalizedApiBase()}/api/info`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ url: validation.normalizedUrl }),
    });

    if (!response.ok) {
      let msg = 'تعذّر تحليل الرابط عبر الخادم. يرجى المحاولة مرة أخرى.';
      try {
        const errBody = await response.json();
        if (errBody?.detail) msg = String(errBody.detail);
      } catch {
        // Fallback to default Arabic error
      }
      throw new Error(msg);
    }

    return (await response.json()) as VideoInfo;
  }

  // Realistic Demo Mode delay
  await new Promise((resolve) => setTimeout(resolve, 650));

  const platform = validation.platform;
  const seed = hashSeed(validation.normalizedUrl);
  const template = DEMO_TEMPLATES[platform];
  const { videoFormats, audioFormats } = buildMockFormats(platform, seed);

  return {
    id: `${platform}-${seed.toString(16)}`,
    sourceUrl: validation.normalizedUrl,
    platform,
    title: template.title,
    author: template.author,
    duration: template.duration,
    publishedAt: template.publishedAt,
    videoFormats,
    audioFormats,
  };
}

export async function triggerFormatDownload(
  video: VideoInfo,
  format: VideoFormatOption,
  onProgress: (percent: number) => void
): Promise<void> {
  if (!isDemoMode()) {
    const endpoint = `${getNormalizedApiBase()}/api/download?url=${encodeURIComponent(
      video.sourceUrl
    )}&format_id=${encodeURIComponent(format.id)}`;

    onProgress(15);
    const response = await fetch(endpoint);
    if (!response.ok) {
      let msg = 'فشل تنزيل الملف من الخادم.';
      try {
        const errBody = await response.json();
        if (errBody?.detail) msg = String(errBody.detail);
      } catch {
        // Fallback to default Arabic error
      }
      throw new Error(msg);
    }
    onProgress(65);
    const blob = await response.blob();
    onProgress(100);
    const objectUrl = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = objectUrl;
    anchor.download = sanitizeDownloadFilename(video.title, format.resolutionTag, format.ext);
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(objectUrl);
    return;
  }

  // Demo Mode: smooth animated progress simulation
  const steps = [12, 28, 46, 67, 84, 96, 100];
  for (const pct of steps) {
    await new Promise((resolve) => setTimeout(resolve, 140));
    onProgress(pct);
  }
}
