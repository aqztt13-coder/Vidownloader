import { useCallback, useEffect, useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { Header } from './components/Header';
import { HeroDownloader } from './components/HeroDownloader';
import { HistoryDrawer } from './components/HistoryDrawer';
import { LandingSections } from './components/LandingSections';
import { VideoResultCard } from './components/VideoResultCard';
import { fetchVideoInfo, triggerFormatDownload } from './services/apiService';
import type {
  DownloadHistoryItem,
  DownloadProgressState,
  PlatformId,
  VideoFormatOption,
  VideoInfo,
} from './types/video';
import {
  clearDownloadHistory,
  loadDownloadHistory,
  removeDownloadHistoryItem,
  saveDownloadHistoryItem,
} from './utils/historyStorage';
import { getPlatformMeta } from './utils/urlParser';

const THEME_STORAGE_KEY = 'vidownloader_theme';

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    return saved ? saved === 'dark' : true;
  });

  const [urlInput, setUrlInput] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [videoInfo, setVideoInfo] = useState<VideoInfo | null>(null);
  const [activeDownload, setActiveDownload] = useState<DownloadProgressState | null>(null);
  const [historyItems, setHistoryItems] = useState<DownloadHistoryItem[]>(() => loadDownloadHistory());
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Sync `.dark` class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage errors
    }
  }, [isDark]);

  // Auto-hide toast notification
  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 4000);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const handleAnalyzeUrl = useCallback(
    async (explicitUrl?: string) => {
      const targetUrl = explicitUrl !== undefined ? explicitUrl : urlInput;
      setErrorMessage(null);
      setIsAnalyzing(true);
      setActiveDownload(null);

      try {
        const result = await fetchVideoInfo(targetUrl);
        setVideoInfo(result);
      } catch (err) {
        setVideoInfo(null);
        setErrorMessage(err instanceof Error ? err.message : 'حدث خطأ أثناء تحليل الرابط.');
      } finally {
        setIsAnalyzing(false);
      }
    },
    [urlInput]
  );

  const handleDownloadFormat = useCallback(
    async (format: VideoFormatOption) => {
      if (!videoInfo) return;

      setActiveDownload({
        formatId: format.id,
        qualityLabel: format.qualityLabel,
        ext: format.ext,
        percent: 5,
        status: 'downloading',
      });

      try {
        await triggerFormatDownload(videoInfo, format, (percent) => {
          setActiveDownload({
            formatId: format.id,
            qualityLabel: format.qualityLabel,
            ext: format.ext,
            percent,
            status: percent >= 100 ? 'completed' : 'downloading',
          });
        });

        const historyEntry: DownloadHistoryItem = {
          id: `${videoInfo.id}-${format.id}-${Date.now()}`,
          videoId: videoInfo.id,
          sourceUrl: videoInfo.sourceUrl,
          platform: videoInfo.platform,
          title: videoInfo.title,
          author: videoInfo.author,
          duration: videoInfo.duration,
          qualityLabel: format.qualityLabel,
          ext: format.ext,
          sizeLabel: format.sizeLabel,
          downloadedAt: new Date().toISOString(),
        };

        const updatedHistory = saveDownloadHistoryItem(historyEntry);
        setHistoryItems(updatedHistory);
        setToastMessage(`تم تنزيل "${format.qualityLabel}" (${format.ext}) وحفظه في سجل التنزيلات`);
      } catch (err) {
        setActiveDownload(null);
        setErrorMessage(err instanceof Error ? err.message : 'تعذّر إتمام عملية التنزيل.');
      }
    },
    [videoInfo]
  );

  const handleSelectPlatformSample = useCallback(
    (platformId: PlatformId) => {
      const meta = getPlatformMeta(platformId);
      setUrlInput(meta.sampleUrl);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      void handleAnalyzeUrl(meta.sampleUrl);
    },
    [handleAnalyzeUrl]
  );

  const handleReloadFromHistory = useCallback(
    (sourceUrl: string) => {
      setUrlInput(sourceUrl);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      void handleAnalyzeUrl(sourceUrl);
    },
    [handleAnalyzeUrl]
  );

  const handleDeleteHistoryItem = useCallback((id: string) => {
    setHistoryItems(removeDownloadHistoryItem(id));
  }, []);

  const handleClearHistory = useCallback(() => {
    setHistoryItems(clearDownloadHistory());
  }, []);

  return (
    <div className="min-h-screen w-full flex flex-col relative overflow-x-hidden bg-[#F5F7FC] dark:bg-[#0B0F19] text-slate-900 dark:text-[#EEF0FE] transition-colors duration-200">
      {/* Subtle atmospheric glow at top */}
      <div
        className="pointer-events-none absolute top-0 inset-x-0 h-96 bg-gradient-to-b from-indigo-500/10 via-cyan-500/5 to-transparent"
        aria-hidden="true"
      />

      <Header
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        historyCount={historyItems.length}
        onOpenHistory={() => setIsHistoryOpen(true)}
      />

      <main className="flex-1 w-full min-w-0 relative z-10">
        <HeroDownloader
          url={urlInput}
          onUrlChange={setUrlInput}
          onSubmit={handleAnalyzeUrl}
          isLoading={isAnalyzing}
          errorMessage={errorMessage}
          onClearError={() => setErrorMessage(null)}
        />

        {videoInfo && (
          <VideoResultCard
            video={videoInfo}
            activeDownload={activeDownload}
            onDownload={handleDownloadFormat}
          />
        )}

        <LandingSections onSelectPlatformSample={handleSelectPlatformSample} />
      </main>

      <HistoryDrawer
        isOpen={isHistoryOpen}
        items={historyItems}
        onClose={() => setIsHistoryOpen(false)}
        onReloadVideo={handleReloadFromHistory}
        onDeleteItem={handleDeleteHistoryItem}
        onClearAll={handleClearHistory}
      />

      {/* Completion Toast Notification */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          data-testid="download-toast"
          className="fixed bottom-5 start-4 end-4 sm:end-auto sm:max-w-md z-50 flex items-center justify-between gap-3 px-4 py-3 rounded-xl bg-slate-900 dark:bg-[#131A2A] border border-emerald-500/40 text-white shadow-2xl"
        >
          <div className="flex items-center gap-2.5 min-w-0 text-xs sm:text-sm font-semibold">
            <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" aria-hidden="true" />
            <span className="break-words min-w-0">{toastMessage}</span>
          </div>
          <button
            type="button"
            onClick={() => setToastMessage(null)}
            aria-label="إغلاق الإشعار"
            className="p-1 rounded-lg text-slate-400 hover:text-white transition-colors shrink-0"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}
