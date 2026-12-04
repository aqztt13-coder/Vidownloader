import { useState } from 'react';
import { CheckCircle2, Download, Film, Music, UserCheck } from 'lucide-react';
import type { DownloadProgressState, VideoFormatOption, VideoInfo } from '../types/video';
import { getPlatformMeta } from '../utils/urlParser';
import { PlatformIcon, VideoThumbnailArtwork } from './PlatformIcon';

interface VideoResultCardProps {
  video: VideoInfo;
  activeDownload: DownloadProgressState | null;
  onDownload: (format: VideoFormatOption) => void;
}

export function VideoResultCard({ video, activeDownload, onDownload }: VideoResultCardProps) {
  const [activeTab, setActiveTab] = useState<'video' | 'audio'>('video');
  const [imgFailed, setImgFailed] = useState(false);

  const platformMeta = getPlatformMeta(video.platform);
  const formats = activeTab === 'video' ? video.videoFormats : video.audioFormats;

  return (
    <section
      aria-label="نتيجة تحليل الفيديو"
      aria-live="polite"
      className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-14"
    >
      <article
        data-testid="video-result-card"
        className="w-full rounded-2xl bg-white/95 dark:bg-[#131A2A]/95 backdrop-blur-md border border-slate-200 dark:border-[#1F2937] p-4 sm:p-6 lg:p-7 shadow-xl dark:shadow-2xl"
      >
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
          {/* RTL Start (Right): Thumbnail Preview */}
          <div className="md:col-span-5 min-w-0 relative aspect-video w-full overflow-hidden rounded-xl border border-slate-200 dark:border-[#1F2937] bg-slate-900">
            {video.thumbnailUrl && !imgFailed ? (
              <div className="relative w-full h-full">
                <img
                  src={video.thumbnailUrl}
                  alt={`معاينة الفيديو: ${video.title}`}
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="w-full h-full object-cover"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/35"
                  aria-hidden="true"
                />
              </div>
            ) : (
              <VideoThumbnailArtwork platform={video.platform} title={video.title} />
            )}

            {/* Detected Platform Badge */}
            <span className="absolute top-3 start-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-950/85 backdrop-blur-sm border border-white/15 text-white text-xs font-bold">
              <span style={{ color: platformMeta.accentHex }}>
                <PlatformIcon platform={video.platform} className="w-3.5 h-3.5" />
              </span>
              <span>{platformMeta.name}</span>
            </span>

            {/* Duration Badge */}
            <span
              dir="ltr"
              className="absolute bottom-3 end-3 px-2.5 py-1 rounded-md bg-slate-950/85 backdrop-blur-sm border border-white/15 text-white font-mono text-xs font-semibold tabular-nums"
            >
              {video.duration}
            </span>
          </div>

          {/* RTL End (Left): Title, Metadata, Tabs & Quality List */}
          <div className="md:col-span-7 min-w-0 flex flex-col gap-4">
            <div className="flex flex-col gap-1.5 min-w-0">
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-[#EEF0FE] leading-snug line-clamp-2 break-words">
                {video.title}
              </h2>
              <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-slate-600 dark:text-[#A8ABB7] min-w-0">
                <span className="inline-flex items-center gap-1.5 font-semibold text-slate-800 dark:text-[#DFE2EF] min-w-0 max-w-full">
                  <UserCheck className="w-4 h-4 text-indigo-500 dark:text-cyan-400 shrink-0" aria-hidden="true" />
                  <bdi className="truncate">{video.author}</bdi>
                </span>
                <span aria-hidden="true">·</span>
                <span className="shrink-0">{video.publishedAt}</span>
                {platformMeta.supportsNoWatermark && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-[#4EDEA3] font-semibold shrink-0">
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>بدون علامة مائية</span>
                    </span>
                  </>
                )}
              </div>
            </div>

            {/* Format Segmented Tabs */}
            <div className="flex flex-col gap-3 min-w-0">
              <div
                role="tablist"
                aria-label="صيغة التحميل"
                className="inline-flex self-start max-w-full p-1 rounded-xl bg-slate-100 dark:bg-[#161E31] border border-slate-200 dark:border-[#1F2937] gap-1"
              >
                <button
                  role="tab"
                  id="tab-video"
                  type="button"
                  aria-selected={activeTab === 'video'}
                  aria-controls="panel-formats"
                  onClick={() => setActiveTab('video')}
                  className={`inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-bold transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 ${
                    activeTab === 'video'
                      ? 'bg-gradient-to-l from-indigo-600 to-cyan-600 text-white shadow-sm'
                      : 'text-slate-600 dark:text-[#A8ABB7] hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <Film className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>فيديو (MP4)</span>
                </button>
                <button
                  role="tab"
                  id="tab-audio"
                  type="button"
                  aria-selected={activeTab === 'audio'}
                  aria-controls="panel-formats"
                  onClick={() => setActiveTab('audio')}
                  className={`inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-bold transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 ${
                    activeTab === 'audio'
                      ? 'bg-gradient-to-l from-indigo-600 to-cyan-600 text-white shadow-sm'
                      : 'text-slate-600 dark:text-[#A8ABB7] hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <Music className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>صوت فقط (MP3)</span>
                </button>
              </div>

              {/* Active Download Progress Banner */}
              {activeDownload && (
                <div
                  data-testid="download-progress-bar"
                  role="status"
                  className="p-3.5 rounded-xl bg-indigo-50/80 dark:bg-[#161E31] border border-indigo-200 dark:border-indigo-500/40 flex flex-col gap-2 min-w-0"
                >
                  <div className="flex items-center justify-between gap-2 text-xs sm:text-sm font-bold min-w-0">
                    <span className="text-slate-800 dark:text-[#EEF0FE] truncate min-w-0">
                      {activeDownload.status === 'completed'
                        ? `اكتمل تنزيل ${activeDownload.qualityLabel} (${activeDownload.ext})`
                        : `جاري تنزيل ${activeDownload.qualityLabel} (${activeDownload.ext})...`}
                    </span>
                    <span dir="ltr" className="font-mono text-indigo-600 dark:text-cyan-400 tabular-nums shrink-0">
                      {activeDownload.percent}%
                    </span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-[#0B0F19] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-l from-indigo-500 to-cyan-400 transition-all duration-150"
                      style={{ width: `${activeDownload.percent}%` }}
                    />
                  </div>
                </div>
              )}

              {/* Formats List */}
              <div
                role="tabpanel"
                id="panel-formats"
                aria-labelledby={activeTab === 'video' ? 'tab-video' : 'tab-audio'}
                className="flex flex-col gap-2 min-w-0"
              >
                {formats.map((format) => {
                  const isCurrentDownloading =
                    activeDownload?.formatId === format.id && activeDownload.status === 'downloading';
                  const isCurrentCompleted =
                    activeDownload?.formatId === format.id && activeDownload.status === 'completed';

                  return (
                    <div
                      key={format.id}
                      className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#161E31] border border-slate-200 dark:border-[#1F2937] hover:border-indigo-400 dark:hover:border-indigo-500/50 transition-colors duration-150 min-w-0"
                    >
                      <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 min-w-0">
                        <span dir="ltr" className="font-mono text-xs sm:text-sm font-bold text-slate-900 dark:text-[#EEF0FE] tabular-nums">
                          {format.qualityLabel}
                        </span>
                        <span className="px-2 py-0.5 rounded-md bg-white dark:bg-[#131A2A] border border-slate-200 dark:border-[#2C303A] font-mono text-[11px] font-semibold text-slate-600 dark:text-[#A8ABB7]">
                          {format.ext}
                        </span>
                        {format.noWatermark && format.kind === 'video' && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-50 dark:bg-[#003824] text-emerald-700 dark:text-[#4EDEA3] text-[11px] font-semibold whitespace-nowrap">
                            <CheckCircle2 className="w-3 h-3 shrink-0" aria-hidden="true" />
                            <span>بدون علامة مائية</span>
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-3 ms-auto sm:ms-0 shrink-0">
                        <span dir="ltr" className="font-mono text-xs sm:text-sm text-slate-500 dark:text-[#A8ABB7] tabular-nums">
                          {format.sizeLabel}
                        </span>

                        <button
                          type="button"
                          disabled={activeDownload?.status === 'downloading'}
                          onClick={() => onDownload(format)}
                          aria-label={`تنزيل ${format.qualityLabel} بصيغة ${format.ext}`}
                          className={`inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-bold transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 disabled:opacity-60 ${
                            format.recommended
                              ? 'bg-gradient-to-l from-indigo-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 text-white shadow-sm'
                              : 'bg-white dark:bg-[#131A2A] border border-slate-200 dark:border-[#2C303A] text-slate-800 dark:text-[#EEF0FE] hover:border-indigo-400 dark:hover:border-cyan-500/60'
                          }`}
                        >
                          {isCurrentCompleted ? (
                            <>
                              <CheckCircle2 className="w-4 h-4 text-emerald-400" aria-hidden="true" />
                              <span>تم التنزيل</span>
                            </>
                          ) : (
                            <>
                              <Download className="w-4 h-4" aria-hidden="true" />
                              <span>{isCurrentDownloading ? 'جاري...' : 'تنزيل'}</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </article>
    </section>
  );
}
