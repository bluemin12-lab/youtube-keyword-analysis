import type { VideoResult } from '../types/youtube';
import { formatDate, formatPercent } from './format';

function escapeCsvField(value: string): string {
  if (/[",\n]/.test(value)) {
    return `"${value.replace(/"/g, '""')}"`;
  }
  return value;
}

const UTF8_BOM = '﻿';

export function downloadResultsCsv(results: VideoResult[], filename: string) {
  const header = ['순위', '제목', '채널', '구독자수', '조회수', '비율', '업로드일', '댓글수', '링크'];
  const rows = results.map((r, i) => [
    String(i + 1),
    r.title,
    r.channelTitle,
    String(r.subscriberCount ?? ''),
    String(r.viewCount),
    formatPercent(r.ratio ?? 0),
    formatDate(r.publishedAt),
    String(r.commentCount),
    `https://www.youtube.com/watch?v=${r.videoId}`,
  ]);

  const csv = [header, ...rows].map((row) => row.map(escapeCsvField).join(',')).join('\r\n');

  // BOM so Excel detects UTF-8 and doesn't mangle Hangul.
  const blob = new Blob([UTF8_BOM + csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}
