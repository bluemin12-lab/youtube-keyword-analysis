import type { AnalyzeStage } from '../api/youtube';

const STAGE_TEXT: Record<AnalyzeStage, string> = {
  searching: '최근 영상 검색 중…',
  'fetching-videos': '영상 통계 조회 중…',
  'fetching-channels': '채널 구독자 수 조회 중…',
};

interface LoadingStateProps {
  stage: AnalyzeStage;
}

export default function LoadingState({ stage }: LoadingStateProps) {
  return (
    <div className="loading-state">
      <div className="spinner" />
      <p>{STAGE_TEXT[stage]}</p>
    </div>
  );
}
