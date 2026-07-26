// --- Raw YouTube Data API v3 response shapes (only fields we use) ---

export interface YouTubeSearchItem {
  id: { videoId: string };
}

export interface YouTubeSearchResponse {
  items: YouTubeSearchItem[];
}

export interface YouTubeVideoItem {
  id: string;
  snippet: {
    title: string;
    channelId: string;
    channelTitle: string;
    publishedAt: string;
    thumbnails: {
      medium?: { url: string };
      default: { url: string };
    };
  };
  statistics: {
    viewCount?: string;
    commentCount?: string;
  };
}

export interface YouTubeVideosResponse {
  items: YouTubeVideoItem[];
}

export interface YouTubeChannelItem {
  id: string;
  statistics: {
    subscriberCount?: string;
    hiddenSubscriberCount: boolean;
  };
}

export interface YouTubeChannelsResponse {
  items: YouTubeChannelItem[];
}

export interface YouTubeApiErrorResponse {
  error: {
    code: number;
    message: string;
    errors: { reason: string }[];
  };
}

// --- Combined UI-facing shape ---

export interface VideoResult {
  videoId: string;
  title: string;
  channelId: string;
  channelTitle: string;
  thumbnailUrl: string;
  publishedAt: string;
  viewCount: number;
  commentCount: number;
  subscriberCount: number | null;
  ratio: number | null;
}

export interface AnalyzeSummary {
  results: VideoResult[];
  excludedHiddenSubCount: number;
  totalFetched: number;
}
