export type PlatformId =
  | 'youtube'
  | 'tiktok'
  | 'instagram'
  | 'facebook'
  | 'twitter'
  | 'pinterest'
  | 'snapchat'
  | 'vimeo'
  | 'reddit';

export interface PlatformMeta {
  id: PlatformId;
  name: string;
  arLabel: string;
  accentHex: string;
  supportsNoWatermark: boolean;
  sampleUrl: string;
  domains: string[];
}

export interface VideoFormatOption {
  id: string;
  kind: 'video' | 'audio';
  qualityLabel: string;
  resolutionTag: string;
  ext: 'MP4' | 'MP3';
  sizeLabel: string;
  sizeBytes: number;
  noWatermark: boolean;
  recommended?: boolean;
}

export interface VideoInfo {
  id: string;
  sourceUrl: string;
  platform: PlatformId;
  title: string;
  author: string;
  duration: string;
  publishedAt: string;
  thumbnailUrl?: string;
  videoFormats: VideoFormatOption[];
  audioFormats: VideoFormatOption[];
}

export interface DownloadHistoryItem {
  id: string;
  videoId: string;
  sourceUrl: string;
  platform: PlatformId;
  title: string;
  author: string;
  duration: string;
  qualityLabel: string;
  ext: 'MP4' | 'MP3';
  sizeLabel: string;
  downloadedAt: string;
}

export interface DownloadProgressState {
  formatId: string;
  qualityLabel: string;
  ext: 'MP4' | 'MP3';
  percent: number;
  status: 'downloading' | 'completed';
}
