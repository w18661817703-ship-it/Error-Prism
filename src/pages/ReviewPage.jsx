import { useNavigate } from 'react-router-dom';
import { useDemo } from '../context/DemoContext';
import { analyzeMistakeReason, getQuestionBreakdown, getReasonLabel } from '../data/mockServices';

const statusLabelMap = {
  done: '会了',
  blocked: '还不会',
  retry: '需要再练',
};

function buildLearningSummary(reason, practicedCount, doneCount, blockedCount) {
  if (blockedCount > 0) {
    return `主要问题集中在“${reason}”，变式题里还有没过的点。`;
  }

  if (doneCount > 0 && practicedCount > 0) {
    return `这轮已经从原题走到了同类训练，能看出方法在变稳。`;
  }

  return '这轮记录已经完成，可以继续往同类题推进。';
}

export default function ReviewPage() {
  const navigate = useNavigate();
  const { session, actions } = useDemo();
  const breakdown = getQuestionBreakdown({
    prompt: session.prompt,
    sampleId: session.sampleId,
  });

  const practicedVariants = session.variants.filter((variant) => {
    const response = session.variantResponses[variant.id];
    return response && response.status && response.status !== 'unstarted';
  });
  const doneCount = practicedVariants.filter(
    (variant) => session.variantResponses[variant.id]?.status === 'done'
  ).length;
  const blockedCount = practicedVariants.filter(
    (variant) => session.variantResponses[variant.id]?.status === 'blocked'
  ).length;
  const analysis = analyzeMistakeReason({
    reason: session.reason,
    steps: session.steps,
    prompt: session.prompt,
  });

  const learningSummary = buildLearningSummary(
    getReasonLabel(session.reason),
    practicedVariants.length,
    doneCount,
    blockedCount
  );
  const reviewFlowText =
    practicedVariants.length > 0
      ? '做完原题 → 标错因 → 拆思路 → 再练同源变式 → 收束'
      : '做完原题 → 标错因 → 拆思路 → 收束';

  function handleRestart() {
    actions.resetSession();
    navigate('/record');
  }

  return (
    <div className="page-stack">
      <div className="card">
        <div className="section-head">
          <div>
            <h2>复盘</h2>
            <p className="section-caption">原题、错因、拆解和变式结果已经收束到同一页。</p>
          </div>
        </div>
        <div className="report-intro-banner review-status-card">
          <span className="report-label">复盘状态</span>
          <strong>已完成本轮复盘</strong>
          <span>{reviewFlowText}</span>
        </div>
        <p className="lead-copy">{learningSummary}</p>
      </div>

      <div className="report-grid">
        <div className="card report-card">
          <span className="report-label">原题</span>
          <strong>{session.source}</strong>
          {session.recognition ? (
            <div className="sample-tags">
              <span>{session.recognition.typeLabel}</span>
              <span>{session.recognition.knowledgePoint}</span>
              <span>{session.inputMode === 'photo' ? '拍照录题' : '文本录题'}</span>
            </div>
          ) : null}
          <p>{session.prompt}</p>
        </div>

        <div className="card report-card">
          <span className="report-label">错因</span>
          <strong>{getReasonLabel(session.reason)}</strong>
          <p>{analysis.summary}</p>
        </div>
      </div>

      <div className="card">
        <div className="section-head">
          <h2>拆解</h2>
        </div>
        <div className="breakdown-stack">
          {breakdown.steps.map((step) => (
            <div className="breakdown-card review-breakdown-card" key={`${step.label}-${step.title}`}>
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
        {breakdown.mistakeSpot ? (
          <div className="force-note breakdown-tip review-breakdown-tip">
            <strong>易错点提示</strong>
            <p>{breakdown.mistakeSpot}</p>
          </div>
        ) : null}
      </div>

      <div className="card">
        <div className="section-head">
          <h2>变式结果</h2>
        </div>
        <div className="variant-review-list">
          {session.variants.map((variant) => {
            const response = session.variantResponses[variant.id];

            return (
              <div className="variant-review-item" key={variant.id}>
                <div className="variant-review-head">
                  <strong>{variant.changeType}</strong>
                  <span>{response?.status ? statusLabelMap[response.status] || '未记录' : '未记录'}</span>
                </div>
                <div className="variant-review-meta variant-review-meta-inline">
                  <span>{variant.shift}</span>
                  <span>{variant.sourceRelation}</span>
                </div>
                <p>{variant.prompt}</p>
                <div className="variant-review-meta">
                  {response?.answer ? <span>{response.answer}</span> : <span>未填写</span>}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="card">
        <div className="action-row">
          <button className="button button-secondary" onClick={() => navigate('/variants')} type="button">
            返回
          </button>
          <button className="button button-primary" onClick={handleRestart} type="button">
            再录一题
          </button>
        </div>
      </div>
    </div>
  );
}
