import { useNavigate } from 'react-router-dom';
import { useDemo } from '../context/DemoContext';
import {
  analyzeMistakeReason,
  generateVariants,
  getQuestionBreakdown,
  getReasonLabel,
} from '../data/mockServices';

export default function BreakdownPage() {
  const navigate = useNavigate();
  const { session, actions } = useDemo();
  const breakdown = getQuestionBreakdown({
    prompt: session.prompt,
    sampleId: session.sampleId,
  });
  const analysis = analyzeMistakeReason({
    reason: session.reason,
    steps: breakdown.steps.map((step) => step.lines.join(' ')),
    prompt: session.prompt,
  });

  function handleContinue() {
    const normalizedSteps = breakdown.steps.map(
      (step) => `${step.label} ${step.title}：${step.summary}`
    );
    const storedSteps = breakdown.mistakeSpot
      ? [...normalizedSteps, `容易错的点：${breakdown.mistakeSpot}`]
      : normalizedSteps;

    actions.setSteps(storedSteps);
    actions.setVariants(generateVariants(session.prompt));
    navigate('/variants');
  }

  return (
    <div className="page-stack">
      <div className="card">
        <div className="section-head">
          <div>
            <h2>拆解</h2>
            <p className="section-caption">按真实课堂讲解方式拆成 3 步。</p>
          </div>
        </div>

        <div className="question-panel question-panel-tight breakdown-overview">
          <div>
            <span className="snapshot-label">原题</span>
            <p>{session.prompt}</p>
          </div>
          <div>
            <span className="snapshot-label">错因</span>
            <p>{getReasonLabel(session.reason)}</p>
          </div>
        </div>

        <div className="breakdown-stack">
          {breakdown.steps.map((step, index) => (
            <div className="breakdown-card" key={`${step.title}-${index + 1}`}>
              <div className="breakdown-card-head">
                <span className="step-chip">{step.label}</span>
                <strong>{step.title}</strong>
              </div>
              <p className="breakdown-summary">{step.summary}</p>
              <div className="breakdown-math">
                {step.lines.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="analysis-note breakdown-note">
          <strong>拆解重点</strong>
          <p>{analysis.focus}</p>
        </div>

        {breakdown.mistakeSpot ? (
          <div className="force-note breakdown-tip">
            <strong>易错点提示</strong>
            <p>{breakdown.mistakeSpot}</p>
          </div>
        ) : null}

        <div className="product-note breakdown-result">
          <strong>本题结论</strong>
          <p>{breakdown.outcome}</p>
        </div>

        <div className="action-row">
          <button className="button button-secondary" onClick={() => navigate('/reason')} type="button">
            返回
          </button>
          <button className="button button-primary" onClick={handleContinue} type="button">
            下一步
          </button>
        </div>
      </div>
    </div>
  );
}
