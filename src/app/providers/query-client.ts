import { QueryClient } from '@tanstack/react-query';
import { ApiError } from '@/shared/api/api-error';

const STALE_TIME_MS = 30_000;
const MAX_RETRY_COUNT = 1;

// 다시 보내면 성공할 수 있는 오류만 재시도한다. 4xx는 다시 보내도 결과가 같다.
const checkRetryable = (error: Error) =>
  error instanceof ApiError && (error.status === undefined || error.status >= 500);

// 저장 요청(mutation)은 중복 저장을 막기 위해 자동으로 재시도하지 않는다. (TanStack Query 기본값)
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: STALE_TIME_MS,
      retry: (failureCount, error) => failureCount < MAX_RETRY_COUNT && checkRetryable(error),
    },
  },
});
