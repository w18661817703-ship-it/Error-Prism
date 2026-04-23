import { Link, useLocation } from 'react-router-dom';
import { FLOW_STEPS } from '../data/flow';
import ProgressSteps from './ProgressSteps';

export default function AppShell({ children }) {
  const location = useLocation();
  const showFlowLayout = FLOW_STEPS.some((step) => step.path === location.pathname);

  return (
    <div className="app-shell app-shell-plain">
      <header className="topbar topbar-plain">
        <Link className="brand brand-plain" to="/">
          错题棱镜
        </Link>
      </header>

      <main className="shell-main shell-main-plain">
        {showFlowLayout ? (
          <>
            <ProgressSteps currentPath={location.pathname} />
            <section className="page-panel">{children}</section>
          </>
        ) : (
          children
        )}
      </main>
    </div>
  );
}
