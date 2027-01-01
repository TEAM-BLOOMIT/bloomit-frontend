import { Outlet, ScrollRestoration } from 'react-router';

export const RootLayout = () => {
  return (
    <>
      <main>
        <Outlet />
      </main>
      <ScrollRestoration />
    </>
  );
};
