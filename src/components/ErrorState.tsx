import { YouTubeApiError } from '../api/youtube';

interface ErrorStateProps {
  error: YouTubeApiError;
  onRetry: () => void;
}

export default function ErrorState({ error, onRetry }: ErrorStateProps) {
  const isSoft = error.kind === 'no_results';
  const canRetry = error.kind !== 'missing_key' && error.kind !== 'no_results';

  return (
    <div className={isSoft ? 'empty-state' : 'error-state'}>
      <p>{error.message}</p>
      {canRetry && (
        <button type="button" onClick={onRetry}>
          다시 시도
        </button>
      )}
    </div>
  );
}
