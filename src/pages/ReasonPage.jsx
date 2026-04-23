import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDemo } from '../context/DemoContext';
import {
  analyzeMistakeReason,
  getReasonId,
  reasonOptions,
} from '../data/mockServices';

export default function ReasonPage() {
  const navigate = useNavigate();
  const { session, actions } = useDemo();
  const [selectedReason, setSelectedReason] = useState(getReasonId(session.reason));
  const selectedOption = reasonOptions.find((item) => item.id === selectedReason);
  const analysisPreview = analyzeMistakeReason({
    reason: selectedReason,
    steps: session.steps,
    prompt: session.prompt,
  });

  function handleContinue() {
    if (!selectedReason) {
      return;
    }

    const currentReason = reasonOptions.find((item) => item.id === selectedReason);
    actions.setReason(currentReason?.label || selectedReason);
    navigate('/breakdown');
  }

  return (
    <div className="page-stack">
      <div className="card">
        <div className="section-head">
          <h2>错因</h2>
        </div>

        <div className="question-panel">
          <p>{session.prompt}</p>
        </div>

        <div className="reason-grid">
          {reasonOptions.map((reason) => (
            <button
              className={`reason-card ${selectedReason === reason.id ? 'reason-card-active' : ''}`}
              key={reason.id}
              onClick={() => setSelectedReason(reason.id)}
              type="button"
            >
              <strong>{reason.label}</strong>
              <p>{reason.description}</p>
            </button>
          ))}
        </div>

        <div className="force-note">
          <strong>{selectedOption ? '已标注错因' : '先标注错因'}</strong>
          <p>{selectedOption ? '后续变式会按这个方向继续训练。' : '未选择前不能进入下一步。'}</p>
        </div>

        {selectedOption ? (
          <div className="analysis-note">
            <strong>{selectedOption.label}</strong>
            <p>{analysisPreview.trainingDirection}</p>
          </div>
        ) : null}

        <div className="action-row">
          <button className="button button-secondary" onClick={() => navigate('/record')} type="button">
            返回
          </button>
          <button
            className="button button-primary"
            disabled={!selectedReason}
            onClick={handleContinue}
            type="button"
          >
            下一步
          </button>
        </div>
      </div>
    </div>
  );
}
