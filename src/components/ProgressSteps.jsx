import { FLOW_STEPS } from '../data/flow';

function getStepStatus(currentPath, stepPath) {
  const currentIndex = FLOW_STEPS.findIndex((step) => step.path === currentPath);
  const stepIndex = FLOW_STEPS.findIndex((step) => step.path === stepPath);

  if (stepIndex < currentIndex) {
    return 'done';
  }

  if (stepIndex === currentIndex) {
    return 'active';
  }

  return 'idle';
}

export default function ProgressSteps({ currentPath }) {
  return (
    <div className="progress-strip">
      {FLOW_STEPS.map((step) => (
        <div
          className={`progress-step progress-step-${getStepStatus(currentPath, step.path)}`}
          key={step.path}
        >
          <span className="progress-index">{step.short}</span>
          <span className="progress-label">{step.label}</span>
        </div>
      ))}
    </div>
  );
}

