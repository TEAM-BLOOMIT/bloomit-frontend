import axios from 'axios';
import type { AxiosError } from 'axios';
import type { ApiErrorResponse, ApiFieldError } from '@/shared/types/api';

// 서버가 응답을 주지 못했을 때 프론트에서 붙이는 코드. 나머지는 서버가 준 code를 그대로 쓴다.
export const CLIENT_ERROR_CODE = {
  NETWORK: 'NETWORK_ERROR',
  TIMEOUT: 'REQUEST_TIMEOUT',
  UNKNOWN: 'UNKNOWN_ERROR',
} as const;

interface ApiErrorOptions {
  code: string;
  message: string;
  status?: number;
  data?: unknown;
  fieldErrors?: ApiFieldError[];
  retryAfterSeconds?: number;
  cause?: unknown;
}

export class ApiError extends Error {
  readonly code: string;
  /** HTTP 상태 코드. 응답을 받지 못했으면 undefined */
  readonly status?: number;
  readonly data: unknown;
  /** 입력란별 오류 */
  readonly fieldErrors: ApiFieldError[];
  /** 429 응답에서 다시 요청할 때까지 기다릴 시간(초) */
  readonly retryAfterSeconds?: number;

  constructor({
    code,
    message,
    status,
    data = null,
    fieldErrors = [],
    retryAfterSeconds,
    cause,
  }: ApiErrorOptions) {
    super(message, { cause });
    this.name = 'ApiError';
    this.code = code;
    this.status = status;
    this.data = data;
    this.fieldErrors = fieldErrors;
    this.retryAfterSeconds = retryAfterSeconds;
  }
}

const isApiErrorResponse = (body: unknown): body is ApiErrorResponse =>
  typeof body === 'object' &&
  body !== null &&
  'code' in body &&
  typeof body.code === 'string' &&
  'message' in body &&
  typeof body.message === 'string';

const isApiFieldError = (value: unknown): value is ApiFieldError =>
  typeof value === 'object' &&
  value !== null &&
  'field' in value &&
  typeof value.field === 'string' &&
  'reason' in value &&
  typeof value.reason === 'string';

// errors가 없거나 형식이 달라도 code와 message는 쓸 수 있게 올바른 항목만 남긴다.
const getFieldErrors = (errors: unknown) =>
  Array.isArray(errors) ? errors.filter(isApiFieldError) : [];

const getRetryAfterSeconds = (error: AxiosError) => {
  const seconds = Number(error.response?.headers['retry-after'] ?? NaN);
  return Number.isFinite(seconds) ? seconds : undefined;
};

export const convertToApiError = (error: unknown) => {
  // 화면을 벗어나 취소된 요청은 오류로 보여줄 필요가 없어 그대로 넘긴다.
  if (!axios.isAxiosError(error) || axios.isCancel(error)) {
    return error;
  }

  const { response } = error;

  if (!response) {
    const isTimeout = error.code === 'ECONNABORTED' || error.code === 'ETIMEDOUT';

    return new ApiError({
      code: isTimeout ? CLIENT_ERROR_CODE.TIMEOUT : CLIENT_ERROR_CODE.NETWORK,
      message: isTimeout
        ? '응답이 늦어지고 있어요. 잠시 후 다시 시도해 주세요.'
        : '인터넷 연결을 확인한 뒤 다시 시도해 주세요.',
      cause: error,
    });
  }

  const { status, data: body } = response;
  const retryAfterSeconds = getRetryAfterSeconds(error);

  if (!isApiErrorResponse(body)) {
    return new ApiError({
      code: CLIENT_ERROR_CODE.UNKNOWN,
      message: '문제가 생겼어요. 잠시 후 다시 시도해 주세요.',
      status,
      retryAfterSeconds,
      cause: error,
    });
  }

  return new ApiError({
    code: body.code,
    message: body.message,
    status,
    data: body.data,
    fieldErrors: getFieldErrors(body.errors),
    retryAfterSeconds,
    cause: error,
  });
};
