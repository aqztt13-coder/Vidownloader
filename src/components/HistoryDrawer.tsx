import { Clock, ExternalLink, History, Trash2, X } from 'lucide-react';
import type { DownloadHistoryItem } from '../types/video';
import { getPlatformMeta } from '../utils/urlParser';
import { PlatformIcon } from './PlatformIcon';

interface HistoryDrawerProps {
  isOpen: boolean;
  items: DownloadHistoryItem[];
  onClose: () => void;
  onReloadVideo: (url: string) => void;
  onDeleteItem: (id: string) => void;
  onClearAll: () => void;
}

function formatArabicDate(iso: string): string {
  try {
    return new Intl.DateTimeFormat('ar-EG', {
      hour: '2-digit',
      minute: '2-digit',
      day: 'numeric',
      month: 'short',
    }).format(new Date(iso));
  } catch {
    return '';
  }
}

export function HistoryDrawer({
  isOpen,
  items,
  onClose,
  onReloadVideo,
  onDeleteItem,
  onClearAll,
}: HistoryDrawerProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="سجل التنزيلات">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer Panel (slides from RTL end / left edge) */}
      <aside className="relative z-10 w-full max-w-md h-full bg-white dark:bg-[#0E1422] border-e border-slate-200 dark:border-[#1F2937] shadow-2xl flex flex-col min-w-0">
        <div className="flex items-center justify-between gap-3 px-5 py-4 border-b border-slate-200 dark:border-[#1F2937] min-w-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <History className="w-5 h-5 text-indigo-600 dark:text-cyan-400 shrink-0" aria-hidden="true" />
            <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-[#EEF0FE] truncate">
              سجل التنزيلات
            </h2>
            <span className="font-mono text-xs font-bold text-slate-500 dark:text-[#9AA3B8] tabular-nums shrink-0">
              ({items.length})
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {items.length > 0 && (
              <button
                type="button"
                onClick={onClearAll}
                className="px-2.5 py-1.5 rounded-lg text-xs font-semibold text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 whitespace-nowrap"
              >
                مسح السجل
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="إغلاق سجل التنزيلات"
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-slate-100 dark:bg-[#161E31] text-slate-600 dark:text-[#A8ABB7] hover:text-slate-900 dark:hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3 min-w-0">
          {items.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center px-6 py-12 gap-3">
              <div className="w-14 h-14 rounded-2xl bg-slate-100 dark:bg-[#161E31] border border-slate-200 dark:border-[#1F2937] flex items-center justify-center text-slate-400 dark:text-[#7E869B]">
                <Clock className="w-6 h-6" aria-hidden="true" />
              </div>
              <p className="text-sm font-bold text-slate-800 dark:text-[#EEF0FE]">
                لا توجد تنزيلات محفوظة بعد
              </p>
              <p className="text-xs text-slate-500 dark:text-[#9AA3B8] leading-relaxed max-w-xs">
                عند تنزيل أي فيديو أو ملف صوتي سيظهر هنا تلقائياً لسهولة الوصول إليه لاحقاً.
              </p>
            </div>
          ) : (
            items.map((item) => {
              const meta = getPlatformMeta(item.platform);
              return (
                <article
                  key={item.id}
                  data-testid="history-item"
                  className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#131A2A] border border-slate-200 dark:border-[#1F2937] flex flex-col gap-2.5 min-w-0"
                >
                  <div className="flex items-start justify-between gap-2 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-slate-700 dark:text-[#DFE2EF] min-w-0">
                      <span style={{ color: meta.accentHex }} className="shrink-0">
                        <PlatformIcon platform={item.platform} className="w-4 h-4" />
                      </span>
                      <span className="truncate">{meta.name}</span>
                      <span aria-hidden="true">·</span>
                      <span dir="ltr" className="font-mono text-indigo-600 dark:text-cyan-400 shrink-0">
                        {item.qualityLabel}
                      </span>
                      <span className="px-1.5 py-0.5 rounded bg-white dark:bg-[#161E31] border border-slate-200 dark:border-[#2C303A] font-mono text-[10px] shrink-0">
                        {item.ext}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onDeleteItem(item.id)}
                      aria-label={`حذف ${item.title} من السجل`}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
                    >
                      <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>

                  <h3 className="text-sm font-bold text-slate-900 dark:text-[#EEF0FE] line-clamp-2 break-words leading-snug">
                    {item.title}
                  </h3>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs text-slate-500 dark:text-[#9AA3B8] min-w-0">
                    <div className="flex items-center gap-2 min-w-0">
                      <span dir="ltr" className="font-mono tabular-nums shrink-0">
                        {item.sizeLabel}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="truncate">{formatArabicDate(item.downloadedAt)}</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        onReloadVideo(item.sourceUrl);
                        onClose();
                      }}
                      className="inline-flex items-center gap-1 text-indigo-600 dark:text-cyan-400 font-bold hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 rounded whitespace-nowrap shrink-0"
                    >
                      <span>إعادة التحليل</span>
                      <ExternalLink className="w-3 h-3" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              );
            })
          )}
        </div>
      </aside>
    </div>
  );
}
