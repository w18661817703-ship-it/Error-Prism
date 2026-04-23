import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import AppShell from './components/AppShell';
import { DemoProvider, useDemo } from './context/DemoContext';
import { getBlockedRoute } from './data/flow';
import BreakdownPage from './pages/BreakdownPage';
import HomePage from './pages/HomePage';
import ReasonPage from './pages/ReasonPage';
import RecordPage from './pages/RecordPage';
import ReviewPage from './pages/ReviewPage';
import VariantsPage from './pages/VariantsPage';

function GuardedRoute({ path, children }) {
  const { session } = useDemo();
  const redirectTo = getBlockedRoute(path, session);

  if (redirectTo) {
    return <Navigate replace to={redirectTo} />;
  }

  return children;
}

function AppRoutes() {
  return (
    <Routes>
      <Route element={<HomePage />} path="/" />
      <Route element={<RecordPage />} path="/record" />
      <Route
        element={
          <GuardedRoute path="/reason">
            <ReasonPage />
          </GuardedRoute>
        }
        path="/reason"
      />
      <Route
        element={
          <GuardedRoute path="/breakdown">
            <BreakdownPage />
          </GuardedRoute>
        }
        path="/breakdown"
      />
      <Route
        element={
          <GuardedRoute path="/variants">
            <VariantsPage />
          </GuardedRoute>
        }
        path="/variants"
      />
      <Route
        element={
          <GuardedRoute path="/review">
            <ReviewPage />
          </GuardedRoute>
        }
        path="/review"
      />
      <Route element={<Navigate replace to="/" />} path="*" />
    </Routes>
  );
}

export default function App() {
  return (
    <DemoProvider>
      <BrowserRouter>
        <AppShell>
          <AppRoutes />
        </AppShell>
      </BrowserRouter>
    </DemoProvider>
  );
}
