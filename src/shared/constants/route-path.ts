// 주소에 id가 들어가는 경로는 react-router의 generatePath로 채워서 사용한다.
// 예: generatePath(ROUTE_PATH.EXPERIENCE_DETAIL, { experienceId })
export const ROUTE_PATH = {
  HOME: '/',
  LOGIN: '/login',
  SIGNUP_TERMS: '/signup/terms',
  SIGNUP_NICKNAME: '/signup/nickname',
  ONBOARDING: '/onboarding',
  EXPERIENCE_CREATE: '/experiences/new',
  EXPERIENCE_DETAIL: '/experiences/:experienceId',
  INTERVIEW: '/experiences/:experienceId/interview',
  ARCHIVE: '/archive',
  FOLDER_DETAIL: '/archive/folders/:folderId',
  STRENGTH_CARDS: '/strength-cards',
  CALENDAR: '/calendar',
  MEMO: '/memos',
  MY: '/my',
} as const;
