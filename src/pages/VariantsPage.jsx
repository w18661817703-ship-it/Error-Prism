import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDemo } from '../context/DemoContext';
import { generateVariants, getQuestionStructureSummary } from '../data/mockServices';

const statusOptions = [
  { id: 'done', label: '会了' },
  { id: 'blocked', label: '还不会' },
  { id: 'retry', label: '需要再练' },
];

function getResponse(session, variantId) {
  return session.variantResponses[variantId] || {
    status: 'unstarted',
    answer: '',
  };
}

export default function VariantsPage() {
  const navigate = useNavigate();
  const { session, actions } = useDemo();

  useEffect(() => {
    if (!session.variants.length) {
      actions.setVariants(generateVariants(session.prompt));
    }
  }, [actions, session.prompt, session.variants.length]);

  const responses = Object.values(session.variantResponses || {});
  const touchedCount = responses.filter((response) => response.status && response.status !== 'unstarted').length;
  const progressPercent = session.variants.length
    ? Math.round((touchedCount / session.variants.length) * 100)
    : 0;
  const structureSummary = getQuestionStructureSummary(session.prompt);

  return (
    <div className="page-stack">
      <div className="card">
        <div className="section-head">
          <div>
            <h2>变式题</h2>
            <p className="section-caption">基于原题结构生成的变式题</p>
          </div>
          <span>{touchedCount} / {session.variants.length}</span>
        </div>

        <div className="question-panel variant-source-panel">
          <span className="snapshot-label">原题</span>
          <p>{session.prompt}</p>
        </div>

        <div className="progress-bar">
          <div className="progress-bar-fill" style={{ width: `${progressPercent}%` }} />
        </div>

        <div className="analysis-note analysis-note-compact">
          <strong>同源结构</strong>
          <p>{structureSummary}</p>
        </div>
      </div>

      <div className="variants-stack">
        {session.variants.map((variant) => {
          const response = getResponse(session, variant.id);

          return (
            <div className="card variant-card" key={variant.id}>
              <div className="variant-head">
                <div>
                  <span className="variant-kicker">{variant.changeType}</span>
                  <h3>{variant.shift}</h3>
                </div>
                <span className="variant-shift">{variant.level}</span>
              </div>

              <div className="variant-origin">
                <strong>从原题变化</strong>
                <span>{variant.sourceRelation}</span>
              </div>

              <p className="variant-prompt">{variant.prompt}</p>

              <div className="variant-focus">
                <strong>训练点</strong>
                <span>{variant.trainingPoint}</span>
              </div>

              <div className="status-switch">
                {statusOptions.map((option) => (
                  <button
                    className={`status-chip ${response.status === option.id ? 'status-chip-active' : ''}`}
                    key={option.id}
                    onClick={() => actions.updateVariantResponse(variant.id, { status: option.id })}
                    type="button"
                  >
                    {option.label}
                  </button>
                ))}
              </div>

              <label className="field">
                <span>记录</span>
                <textarea
                  className="textarea textarea-step"
                  onChange={(event) =>
                    actions.updateVariantResponse(variant.id, { answer: event.target.value })
                  }
                  placeholder="写一句思路或卡点。"
                  rows={3}
                  value={response.answer}
                />
              </label>
            </div>
          );
        })}
      </div>

      <div className="card">
        <div className="action-row action-row-spread">
          <div className="action-row">
            <button className="button button-secondary" onClick={() => navigate('/breakdown')} type="button">
              返回
            </button>
            <button
              className="button button-primary"
              disabled={touchedCount === 0}
              onClick={() => navigate('/review')}
              type="button"
            >
              下一步
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
