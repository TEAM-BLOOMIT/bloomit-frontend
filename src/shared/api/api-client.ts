import axios from 'axios';
import { convertToApiError } from '@/shared/api/api-error';

const API_PREFIX = '/api/v1';
const REQUEST_TIMEOUT_MS = 10_000;

export const apiClient = axios.create({
  baseURL: `${import.meta.env.VITE_API_BASE_URL ?? ''}${API_PREFIX}`,
  timeout: REQUEST_TIMEOUT_MS,
});

apiClient.interceptors.response.use(
  (response) => response,
  (error: unknown) => Promise.reject(convertToApiError(error)),
);
