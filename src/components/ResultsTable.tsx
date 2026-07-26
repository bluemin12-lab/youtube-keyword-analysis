import type { VideoResult } from '../types/youtube';
import { downloadResultsCsv } from '../utils/exportCsv';
import ResultRow from './ResultRow';

interface ResultsTableProps {
  results: VideoResult[];
  totalFetched: number;
  excludedHiddenSubCount: number;
  keyword: string;
}

export default function ResultsTable({ results, totalFetched, excludedHiddenSubCount, keyword }: ResultsTableProps) {
  function handleExport() {
    downloadResultsCsv(results, `youtube-${keyword}-${Date.now()}.csv`);
  }

  return (
    <div className="results">
      <div className="results-header">
        <p className="results-summary">
          검색된 {totalFetched}개 영상 중 {results.length}개가 구독자 대비 조회수 100% 이상입니다.
          {excludedHiddenSubCount > 0 && ` (구독자 수가 비공개인 채널 ${excludedHiddenSubCount}개는 비교에서 제외됨)`}
        </p>
        {results.length > 0 && (
          <button type="button" className="export-button" onClick={handleExport}>
            엑셀로 내보내기
          </button>
        )}
      </div>
      {results.length === 0 ? (
        <p className="empty-state">조건을 충족하는 영상이 없습니다.</p>
      ) : (
        <div className="results-table">
          <div className="result-row result-row--header">
            <span>#</span>
            <span className="thumb" />
            <span>제목</span>
            <span>채널</span>
            <span>구독자수</span>
            <span>조회수</span>
            <span>비율</span>
            <span>업로드일</span>
            <span>댓글수</span>
          </div>
          {results.map((result, index) => (
            <ResultRow key={result.videoId} result={result} rank={index + 1} />
          ))}
        </div>
      )}
    </div>
  );
}
