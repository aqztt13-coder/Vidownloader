import type { DownloadHistoryItem } from '../types/video';

const STORAGE_KEY = 'vidownloader_history_v1';
const MAX_HISTORY_ITEMS = 25;

export function loadDownloadHistory(): DownloadHistoryItem[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is DownloadHistoryItem =>
        Boolean(item && typeof item.id === 'string' && typeof item.title === 'string')
    );
  } catch {
    return [];
  }
}

export function saveDownloadHistoryItem(item: DownloadHistoryItem): DownloadHistoryItem[] {
  const existing = loadDownloadHistory();
  const deduped = existing.filter(
    (entry) => !(entry.sourceUrl === item.sourceUrl && entry.qualityLabel === item.qualityLabel && entry.ext === item.ext)
  );
  const next = [item, ...deduped].slice(0, MAX_HISTORY_ITEMS);
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota failures cleanly
    }
  }
  return next;
}

export function removeDownloadHistoryItem(id: string): DownloadHistoryItem[] {
  const next = loadDownloadHistory().filter((entry) => entry.id !== id);
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota failures cleanly
    }
  }
  return next;
}

export function clearDownloadHistory(): DownloadHistoryItem[] {
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors cleanly
    }
  }
  return [];
}
