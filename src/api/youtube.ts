import type {
  AnalyzeSummary,
  VideoResult,
  YouTubeApiErrorResponse,
  YouTubeChannelItem,
  YouTubeChannelsResponse,
  YouTubeSearchResponse,
  YouTubeVideoItem,
  YouTubeVideosResponse,
} from '../types/youtube';

const API_BASE = 'https://www.googleapis.com/youtube/v3';
const API_KEY = import.meta.env.VITE_YOUTUBE_API_KEY;

export type YouTubeErrorKind =
  | 'missing_key'
  | 'quota_exceeded'
  | 'invalid_key'
  | 'no_results'
  | 'network'
  | 'unknown';

export class YouTubeApiError extends Error {
  kind: YouTubeErrorKind;

  constructor(kind: YouTubeErrorKind, message: string) {
    super(message);
    this.kind = kind;
  }
}

async function fetchYouTube<T>(path: string, params: Record<string, string>): Promise<T> {
  if (!API_KEY) {
    throw new YouTubeApiError(
      'missing_key',
      'YouTube API 키가 설정되지 않았습니다. .env 파일에 VITE_YOUTUBE_API_KEY를 추가한 뒤 개발 서버를 재시작하세요. (README.md 참고)',
    );
  }

  const query = new URLSearchParams({ ...params, key: API_KEY });
  let response: Response;
  try {
    response = await fetch(`${API_BASE}${path}?${query.toString()}`);
  } catch {
    throw new YouTubeApiError('network', '네트워크 오류가 발생했습니다. 인터넷 연결을 확인하세요.');
  }

  if (!response.ok) {
    let reason = 'unknown';
    let message = `YouTube API 요청이 실패했습니다 (HTTP ${response.status}).`;
    try {
      const body: YouTubeApiErrorResponse = await response.json();
      reason = body.error?.errors?.[0]?.reason ?? reason;
      message = body.error?.message ?? message;
    } catch {
      // response body wasn't JSON; keep defaults
    }

    if (reason === 'quotaExceeded' || reason === 'dailyLimitExceeded') {
      throw new YouTubeApiError(
        'quota_exceeded',
        'YouTube API 일일 쿼터를 초과했습니다. 내일 다시 시도하거나 다른 API 키/프로젝트를 사용하세요.',
      );
    }
    if (reason === 'keyInvalid' || reason === 'forbidden' || reason === 'badRequest') {
      throw new YouTubeApiError(
        'invalid_key',
        'YouTube API 키가 거부되었습니다. 키가 올바른지, Google Cloud Console에서 YouTube Data API v3가 활성화되어 있는지 확인하세요.',
      );
    }
    throw new YouTubeApiError('unknown', message);
  }

  return response.json() as Promise<T>;
}

export async function searchVideos(keyword: string): Promise<string[]> {
  const data = await fetchYouTube<YouTubeSearchResponse>('/search', {
    part: 'snippet',
    q: keyword,
    type: 'video',
    order: 'date',
    maxResults: '50',
  });
  return data.items.map((item) => item.id.videoId);
}

export async function getVideoStatsBatch(videoIds: string[]): Promise<YouTubeVideoItem[]> {
  const chunks: string[][] = [];
  for (let i = 0; i < videoIds.length; i += 50) {
    chunks.push(videoIds.slice(i, i + 50));
  }

  const results = await Promise.all(
    chunks.map((chunk) =>
      fetchYouTube<YouTubeVideosResponse>('/videos', {
        part: 'snippet,statistics',
        id: chunk.join(','),
      }),
    ),
  );

  return results.flatMap((r) => r.items);
}

export async function getChannelStatsBatch(channelIds: string[]): Promise<YouTubeChannelItem[]> {
  const uniqueIds = [...new Set(channelIds)];
  const chunks: string[][] = [];
  for (let i = 0; i < uniqueIds.length; i += 50) {
    chunks.push(uniqueIds.slice(i, i + 50));
  }

  const results = await Promise.all(
    chunks.map((chunk) =>
      fetchYouTube<YouTubeChannelsResponse>('/channels', {
        part: 'statistics',
        id: chunk.join(','),
      }),
    ),
  );

  return results.flatMap((r) => r.items);
}

export type AnalyzeStage = 'searching' | 'fetching-videos' | 'fetching-channels';

// search.list costs 100 quota units, videos.list/channels.list cost 1 unit each per call —
// the search call dominates usage (default 10,000/day quota ≈ 100 searches/day).
export async function fetchAnalyzedVideos(
  keyword: string,
  onStageChange?: (stage: AnalyzeStage) => void,
): Promise<AnalyzeSummary> {
  onStageChange?.('searching');
  const videoIds = await searchVideos(keyword);
  if (videoIds.length === 0) {
    throw new YouTubeApiError('no_results', '해당 키워드로 검색된 영상이 없습니다. 다른 키워드로 시도해보세요.');
  }

  onStageChange?.('fetching-videos');
  const videos = await getVideoStatsBatch(videoIds);

  const channelIds = videos.map((v) => v.snippet.channelId);
  onStageChange?.('fetching-channels');
  const channels = await getChannelStatsBatch(channelIds);
  const channelMap = new Map(channels.map((c) => [c.id, c]));

  let excludedHiddenSubCount = 0;
  const combined: VideoResult[] = videos.map((v) => {
    const channel = channelMap.get(v.snippet.channelId);
    const hidden =
      !channel || channel.statistics.hiddenSubscriberCount || channel.statistics.subscriberCount === undefined;
    if (hidden) excludedHiddenSubCount += 1;

    const subscriberCount = hidden ? null : Number(channel!.statistics.subscriberCount);
    const viewCount = Number(v.statistics.viewCount ?? 0);
    const ratio = subscriberCount && subscriberCount > 0 ? viewCount / subscriberCount : null;

    return {
      videoId: v.id,
      title: v.snippet.title,
      channelId: v.snippet.channelId,
      channelTitle: v.snippet.channelTitle,
      thumbnailUrl: v.snippet.thumbnails.medium?.url ?? v.snippet.thumbnails.default.url,
      publishedAt: v.snippet.publishedAt,
      viewCount,
      commentCount: Number(v.statistics.commentCount ?? 0),
      subscriberCount,
      ratio,
    };
  });

  const results = combined
    .filter((r): r is VideoResult & { ratio: number } => r.ratio !== null && r.ratio >= 1.0)
    .sort((a, b) => b.ratio! - a.ratio!);

  return { results, excludedHiddenSubCount, totalFetched: videos.length };
}
