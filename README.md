# Bloomit Frontend

경험 기록, AI 인터뷰, 강점 카드, 경험 정리·보관을 제공하는 **Bloomit**의 프론트엔드 저장소입니다.

## 프로젝트 소개

- 사용자의 다양한 경험을 기록하고(씨앗 `SEED` → 새싹 `GROWING` → 활짝 핀 꽃 `BLOOMED`), AI 인터뷰와 꼬리 질문을 통해 정리본과 강점 카드를 만들어가는 서비스입니다.
- 폴더·태그·메모·캘린더 기능을 통해 기록한 경험을 한눈에 관리하고 아카이빙할 수 있습니다.

## 역할 분담

| 파트                          | 담당 화면                                                   | 담당                    |
| :---------------------------- | :---------------------------------------------------------- | :---------------------- |
| **A. 핵심 기록과 AI 인터뷰**  | 새 기록, 메모, 인터뷰, 인터뷰 완료 팝업, 경험 상세          | 피카츄 (`@huijeanjang`) |
| **B. 진입, 계정, 탐색, 관리** | 로그인과 가입, 온보딩, 홈, 보관함, 강점 카드 모아보기, 마이 | 로키 (`@w1nterblossom`) |
| **후순위 / 공통**             | 캘린더 (2순위)                                              | 추후 배정               |

## 기술 스택

- **Core:** React, TypeScript, Vite
- **State & Data Fetching:** TanStack Query, Axios, Zustand
- **Routing:** React Router
- **Styling:** Tailwind CSS (`clsx`, `tailwind-merge` 기반 `cn` 유틸)
- **Package Manager:** pnpm
- **Code Quality & CI/CD:** ESLint, Prettier (`prettier-plugin-tailwindcss`), Husky, lint-staged, commitlint, GitHub Actions, Vercel

## 폴더 구조

import는 **`app` → `pages` → `features` → `shared`** 단방향만 허용합니다.
`features`끼리는 서로 import하지 않으며, 함께 필요할 때는 `pages`에서 조합합니다.

```text
src
├── app        # 라우터, 전역 Provider, 레이아웃, 전역 스타일
├── pages      # 화면 단위
│   ├── home
│   │   ├── components
│   │   └── home-page.tsx
│   ├── login, signup, onboarding
│   ├── experience-create, interview, experience-detail
│   ├── archive, strength-cards
│   └── calendar, memo, my
├── features   # 도메인 단위
│   ├── experience
│   │   ├── api        # API 함수, queryOptions, mutation
│   │   ├── components
│   │   ├── hooks
│   │   └── types
│   ├── auth, interview, summary, strength-card
│   └── folder, tag, memo, notification
└── shared     # 공통 코드
    ├── api            # axios 클라이언트, 공통 응답 처리
    ├── assets         # 아이콘, 이미지
    ├── components     # Button, ConfirmDialog, PetalProgress 등
    └── constants, hooks, types, utils
```

## 팀 문서

- 상세 코딩 컨벤션, 도메인 용어, API 명세는 팀 노션(Notion)을 기준으로 합니다.
