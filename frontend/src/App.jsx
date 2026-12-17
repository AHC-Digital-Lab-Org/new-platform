import { Suspense } from 'react';
import { Route, Routes } from 'react-router';
import Layout from '@/shared/components/Layout.jsx';
import HomePage from '@/pages/HomePage.jsx';
import NotFoundPage from '@/pages/NotFoundPage.jsx';
import ErrorStatusPage from '@/pages/ErrorStatusPage.jsx';
import SitePage from '@/pages/site/SitePage.jsx';
import { PATHS } from '@/pages/site/paths.js';
import { RequireAuth, RequireRole } from '@/modules/auth/guards.jsx';
import { modules } from '@/modules/index.js';
import { useAuthLocale } from '@/modules/auth/locale.js';

function PageLoading() {
  const { t } = useAuthLocale();
  return (
    <p role="status" className="text-slate-500">
      {t('Cargando…')}
    </p>
  );
}

const page = (Component, { guard, roles } = {}) => {
  let content = (
    <Suspense fallback={<PageLoading />}>
      <Component />
    </Suspense>
  );
  if (roles) content = <RequireRole roles={roles}>{content}</RequireRole>;
  if (guard === 'auth' || roles) {
    content = <RequireAuth>{content}</RequireAuth>;
  }
  return content;
};

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={page(HomePage)} />
        {Object.entries(PATHS).map(([id, path]) => (
          <Route key={path} path={path} element={<SitePage key={id} id={id} />} />
        ))}
        <Route path="/401" element={<ErrorStatusPage status={401} />} />
        <Route path="/403" element={<ErrorStatusPage status={403} />} />
        <Route path="/404" element={<ErrorStatusPage status={404} />} />
        {modules.flatMap(({ path, Component, routes, guard, roles }) =>
          routes
            ? routes.map((route) => (
                <Route
                  key={route.path}
                  path={route.path}
                  element={page(route.Component, route)}
                />
              ))
            : [
                <Route
                  key={path}
                  path={`${path}/*`}
                  element={page(Component, { guard, roles })}
                />,
              ],
        )}
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
