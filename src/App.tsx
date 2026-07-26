import { useState } from 'react';
import { fetchAnalyzedVideos, YouTubeApiError } from './api/youtube';
import type { AnalyzeStage } from './api/youtube';
import type { AnalyzeSummary } from './types/youtube';
import SearchBar from './components/SearchBar';
import LoadingState from './components/LoadingState';
import ErrorState from './components/ErrorState';
import ResultsTable from './components/ResultsTable';

type Status = 'idle' | 'loading' | 'success' | 'error';

export default function App() {
  const [status, setStatus] = useState<Status>('idle');
  const [stage, setStage] = useState<AnalyzeStage>('searching');
  const [summary, setSummary] = useState<AnalyzeSummary | null>(null);
  const [error, setError] = useState<YouTubeApiError | null>(null);
  const [lastKeyword, setLastKeyword] = useState('');

  async function handleSearch(keyword: string) {
    setStatus('loading');
    setError(null);
    setLastKeyword(keyword);
    try {
      const result = await fetchAnalyzedVideos(keyword, setStage);
      setSummary(result);
      setStatus('success');
    } catch (e) {
      setError(e instanceof YouTubeApiError ? e : new YouTubeApiError('unknown', String(e)));
      setStatus('error');
    }
  }

  return (
    <div className="app">
      <h1>YouTube 키워드 분석</h1>
      <p className="subtitle">키워드로 검색된 최신 영상 중 구독자 대비 조회수가 100% 이상인 영상을 찾아드립니다.</p>
      <SearchBar onSearch={handleSearch} disabled={status === 'loading'} />

      {status === 'loading' && <LoadingState stage={stage} />}
      {status === 'error' && error && <ErrorState error={error} onRetry={() => handleSearch(lastKeyword)} />}
      {status === 'success' && summary && (
        <ResultsTable
          results={summary.results}
          totalFetched={summary.totalFetched}
          excludedHiddenSubCount={summary.excludedHiddenSubCount}
          keyword={lastKeyword}
        />
      )}
    </div>
  );
}
