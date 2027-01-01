import { createBrowserRouter } from 'react-router';
import { InitialLoading } from '@/app/layouts/initial-loading';
import { RootLayout } from '@/app/layouts/root-layout';
import { ROUTE_PATH } from '@/shared/constants/route-path';

export const router = createBrowserRouter([
  {
    Component: RootLayout,
    HydrateFallback: InitialLoading,
    children: [
      {
        path: ROUTE_PATH.HOME,
        lazy: async () => {
          const { HomePage } = await import('@/pages/home/home-page');
          return { Component: HomePage };
        },
      },
      {
        path: '*',
        lazy: async () => {
          const { NotFoundPage } = await import('@/pages/not-found/not-found-page');
          return { Component: NotFoundPage };
        },
      },
    ],
  },
]);
