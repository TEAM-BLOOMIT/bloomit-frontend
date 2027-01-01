export interface ApiResponse<T> {
  success: true;
  code: string;
  message: string;
  data: T;
}

export interface ApiFieldError {
  field: string;
  reason: string;
}

export interface ApiErrorResponse {
  success: false;
  code: string;
  message: string;
  data: unknown;
  errors?: ApiFieldError[] | null;
}
