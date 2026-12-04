import { useMemo, useRef, type FormEvent } from 'react';
import { AlertCircle, ClipboardPaste, Download, Link2, Loader2, X } from 'lucide-react';
import { detectPlatformFromUrl, getPlatformMeta, SUPPORTED_PLATFORMS } from '../utils/urlParser';
import { PlatformIcon } from './PlatformIcon';

interface HeroDownloaderProps {
  url: string;
  onUrlChange: (value: string) => void;
  onSubmit: (urlToFetch?: string) => void;
  isLoading: boolean;
  errorMessage: string | null;
  onClearError: () => void;
}

const QUICK_EXAMPLES = ['youtube', 'tiktok', 'instagram', 'twitter'] as const;

export function HeroDownloader({
  url,
  onUrlChange,
  onSubmit,
  isLoading,
  errorMessage,
  onClearError,
}: HeroDownloaderProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const detectedPlatform = useMemo(() => detectPlatformFromUrl(url), [url]);
  const detectedMeta = useMemo(
    () => (detectedPlatform ? getPlatformMeta(detectedPlatform) : null),
    [detectedPlatform]
  );

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSubmit();
  };

  const handlePaste = async () => {
    onClearError();
    try {
      const text = await navigator.clipboard.readText();
      if (text) {
        onUrlChange(text.trim());
      } else {
        inputRef.current?.focus();
      }
    } catch {
      inputRef.current?.focus();
    }
  };

  const handleClear = () => {
    onUrlChange('');
    onClearError();
    inputRef.current?.focus();
  };

  const handleQuickExample = (platformId: (typeof QUICK_EXAMPLES)[number]) => {
    const meta = getPlatformMeta(platformId);
    onClearError();
    onUrlChange(meta.sampleUrl);
    onSubmit(meta.sampleUrl);
  };

  return (
    <section id="top" className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-16 pb-10">
      <div className="w-full max-w-4xl mx-auto flex flex-col items-center text-center gap-5 sm:gap-6 min-w-0">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight text-slate-900 dark:text-[#EEF0FE] text-balance max-w-3xl break-words">
          حمّل الفيديوهات من جميع المنصات{' '}
          <span className="bg-gradient-to-l from-indigo-500 to-cyan-400 bg-clip-text text-transparent">
            بضغطة زر
          </span>
        </h1>

        <p className="text-base sm:text-lg text-slate-600 dark:text-[#A8ABB7] max-w-2xl leading-relaxed text-pretty">
          أداة سريعة ومجانية لحفظ مقاطع الفيديو والصوتيات بأعلى دقة تصل إلى 4K وبدون علامة مائية، مباشرة من المتصفح.
        </p>

        {/* Main Downloader Form */}
        <div className="w-full max-w-3xl mx-auto relative mt-2 min-w-0">
          <div
            className="pointer-events-none absolute -inset-0.5 rounded-2xl bg-gradient-to-l from-indigo-500/30 to-cyan-500/30 blur-md opacity-70 dark:opacity-80"
            aria-hidden="true"
          />

          <form
            onSubmit={handleFormSubmit}
            noValidate
            className="relative w-full flex flex-col sm:flex-row items-stretch sm:items-center gap-2 p-2 rounded-2xl bg-white/95 dark:bg-[#131A2A]/95 backdrop-blur-md border border-slate-200 dark:border-[#1F2937] shadow-xl dark:shadow-2xl"
          >
            <div className="flex-1 min-w-0 flex items-center gap-2 ps-2 pe-1 sm:ps-3">
              {/* Auto-detection badge or generic link icon */}
              {detectedMeta ? (
                <span
                  data-testid="detected-platform-badge"
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-[#181B25] border border-slate-200 dark:border-[#2C303A] text-xs font-bold text-slate-800 dark:text-[#EEF0FE] shrink-0"
                  title={`تم التعرف على المنصة: ${detectedMeta.name}`}
                >
                  <span style={{ color: detectedMeta.accentHex }}>
                    <PlatformIcon platform={detectedMeta.id} className="w-4 h-4" />
                  </span>
                  <span className="hidden xs:inline sm:inline">{detectedMeta.name}</span>
                </span>
              ) : (
                <Link2 className="w-5 h-5 text-slate-400 dark:text-[#A8ABB7] shrink-0" aria-hidden="true" />
              )}

              <label htmlFor="video-url-input" className="sr-only">
                رابط الفيديو
              </label>
              <input
                ref={inputRef}
                id="video-url-input"
                type="url"
                dir={url.length > 0 ? 'ltr' : 'rtl'}
                value={url}
                onChange={(e) => {
                  onUrlChange(e.target.value);
                  if (errorMessage) onClearError();
                }}
                placeholder="الصق رابط الفيديو هنا — YouTube أو TikTok أو Instagram"
                aria-invalid={Boolean(errorMessage)}
                className={`flex-1 min-w-0 bg-transparent border-0 text-slate-900 dark:text-[#EEF0FE] placeholder:text-slate-400 dark:placeholder:text-[#7E869B] text-sm sm:text-base py-2.5 px-1 focus:outline-none ${
                  url.length > 0 ? 'text-left' : 'text-start'
                }`}
              />

              {url.length > 0 && (
                <button
                  type="button"
                  onClick={handleClear}
                  aria-label="مسح الرابط"
                  className="inline-flex items-center justify-center w-8 h-8 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-[#1E273D] transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              )}

              <button
                type="button"
                onClick={handlePaste}
                className="inline-flex items-center justify-center gap-1.5 px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl bg-slate-100 dark:bg-[#181B25] border border-slate-200 dark:border-[#2C303A] text-slate-700 dark:text-[#DFE2EF] hover:text-slate-900 dark:hover:text-white hover:border-slate-300 dark:hover:border-slate-600 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
              >
                <ClipboardPaste className="w-4 h-4" aria-hidden="true" />
                <span>لصق</span>
              </button>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-2.5 sm:py-3 rounded-xl bg-gradient-to-l from-indigo-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 disabled:opacity-70 text-white text-sm sm:text-[15px] font-bold shadow-lg shadow-indigo-500/25 transition-all duration-150 active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                  <span>جاري التحليل...</span>
                </>
              ) : (
                <>
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span>تحميل</span>
                </>
              )}
            </button>
          </form>

          {/* Friendly Arabic Validation Error */}
          {errorMessage && (
            <div
              role="alert"
              className="mt-3 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-800/60 text-red-700 dark:text-red-200 text-sm font-medium text-start min-w-0"
            >
              <AlertCircle className="w-4 h-4 shrink-0 text-red-600 dark:text-red-400" aria-hidden="true" />
              <span className="min-w-0 break-words">{errorMessage}</span>
            </div>
          )}
        </div>

        {/* Quick Demo Links & Platform Strip */}
        <div className="flex flex-wrap items-center justify-center gap-2 pt-1 text-xs sm:text-sm text-slate-500 dark:text-[#9AA3B8] max-w-full">
          <span>جرّب مثالاً سريعاً:</span>
          {QUICK_EXAMPLES.map((platformId) => {
            const meta = SUPPORTED_PLATFORMS.find((p) => p.id === platformId)!;
            return (
              <button
                key={platformId}
                type="button"
                onClick={() => handleQuickExample(platformId)}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white dark:bg-[#131A2A] border border-slate-200 dark:border-[#1F2937] text-slate-700 dark:text-[#DFE2EF] hover:border-indigo-400 dark:hover:border-cyan-500/60 hover:text-indigo-600 dark:hover:text-cyan-400 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
              >
                <span style={{ color: meta.accentHex }}>
                  <PlatformIcon platform={meta.id} className="w-3.5 h-3.5" />
                </span>
                <span>{meta.name}</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
