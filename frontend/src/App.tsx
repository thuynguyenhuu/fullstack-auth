import { Toaster } from 'react-hot-toast';
import { Routes, Route } from 'react-router-dom';
import { Suspense, lazy } from 'react';
import ROUTES from './constants/routes';
import Layout from './components/Layout';
import NotFoundPage from './pages/NotFoundPage';
import PrivateRoute from './routes/PrivateRoute';

// Lazy load pages
const HomePage = lazy(() => import('./pages/HomePage'));
const RegisterPage = lazy(() => import('./pages/RegisterPage'));
const LoginPage = lazy(() => import('./pages/LoginPage'));
const DashboardPage = lazy(() => import('./pages/DashboardPage'));

// TODO: Replace with real AuthGuard logic
// Remove local PrivateRoute, use the imported one from './routes/PrivateRoute'

function App() {
  return (
    <>
      <Suspense fallback={<div>Loading...</div>}>
        <Routes>
          <Route path={ROUTES.HOME} element={<Layout><HomePage /></Layout>} />
          <Route path={ROUTES.REGISTER} element={<Layout><RegisterPage /></Layout>} />
          <Route path={ROUTES.LOGIN} element={<Layout><LoginPage /></Layout>} />

          <Route
            path="/dashboard"
            element={
              <PrivateRoute>
                <Layout>
                  <DashboardPage />
                </Layout>
              </PrivateRoute>
            }
          />

          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>

      <Toaster position="top-right" reverseOrder={false} />
    </>
  );
}

export default App;