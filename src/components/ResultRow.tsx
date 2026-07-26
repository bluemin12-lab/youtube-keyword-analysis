import type { VideoResult } from '../types/youtube';
import { formatDate, formatNumber, formatPercent } from '../utils/format';

interface ResultRowProps {
  result: VideoResult;
  rank: number;
}

export default function ResultRow({ result, rank }: ResultRowProps) {
  return (
    <div className="result-row">
      <span className="rank">{rank}</span>
      <img className="thumb" src={result.thumbnailUrl} alt="" loading="lazy" />
      <a
        className="title"
        href={`https://www.youtube.com/watch?v=${result.videoId}`}
        target="_blank"
        rel="noreferrer"
      >
        {result.title}
      </a>
      <span className="channel">{result.channelTitle}</span>
      <span className="subscribers">{formatNumber(result.subscriberCount ?? 0)}</span>
      <span className="views">{formatNumber(result.viewCount)}</span>
      <span className="ratio-badge">{formatPercent(result.ratio ?? 0)}</span>
      <span className="date">{formatDate(result.publishedAt)}</span>
      <span className="comments">{formatNumber(result.commentCount)}</span>
    </div>
  );
}
