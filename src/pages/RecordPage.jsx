import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDemo } from '../context/DemoContext';
import { recognizeQuestionFromImage, sampleQuestions } from '../data/mockServices';

export default function RecordPage() {
  const navigate = useNavigate();
  const { session, actions } = useDemo();
  const [questionText, setQuestionText] = useState(session.prompt);
  const [source, setSource] = useState(session.source || '作业更正');
  const [sampleId, setSampleId] = useState(session.sampleId || '');
  const [inputMode, setInputMode] = useState(session.inputMode || 'manual');
  const [recognition, setRecognition] = useState(session.recognition);
  const [isRecognizing, setIsRecognizing] = useState(false);

  const canContinue = questionText.trim().length > 0;

  function handleUseSample(question) {
    setQuestionText(question.prompt);
    setSource(question.source);
    setSampleId(question.id);
    setInputMode('manual');
    setRecognition(null);
  }

  async function handlePhotoCapture() {
    setIsRecognizing(true);

    try {
      const result = await recognizeQuestionFromImage({ sampleId });
      setQuestionText(result.prompt);
      setSource(result.source);
      setSampleId(result.sampleId || '');
      setInputMode('photo');
      setRecognition(result);
    } finally {
      setIsRecognizing(false);
    }
  }

  function handleSubmit() {
    if (!canContinue) {
      return;
    }

    actions.setQuestion({
      prompt: questionText,
      source,
      sampleId,
      inputMode,
      recognition,
    });
    navigate('/reason');
  }

  return (
    <div className="page-stack">
      <div className="card">
        <div className="section-head">
          <div>
            <h2>录题</h2>
            <p className="section-caption">输入题目，或直接选择示例题开始演示。</p>
          </div>
        </div>

        <div className="capture-entry">
          <div>
            <strong>拍照录题</strong>
            <span>用于演示拍照录题流程</span>
          </div>
          <button
            className="button button-ghost"
            onClick={handlePhotoCapture}
            type="button"
          >
            {isRecognizing ? '识别中...' : '拍照录题'}
          </button>
        </div>

        {recognition ? (
          <div className="recognized-panel">
            <div className="recognized-head">
              <strong>{recognition.message}</strong>
              <span className="record-badge">拍照识别</span>
            </div>
            <p className="recognized-copy">题目内容已自动填入输入框，可直接继续下一步。</p>
          </div>
        ) : null}

        <label className="field">
          <span>题目内容</span>
          <textarea
            className="textarea textarea-record"
            onChange={(event) => {
              setQuestionText(event.target.value);
              if (inputMode !== 'photo') {
                setSampleId('');
              }
            }}
            placeholder="输入题目，或先点下面的示例题。"
            rows={8}
            value={questionText}
          />
        </label>

        <label className="field">
          <span>题目来源</span>
          <select className="select" onChange={(event) => setSource(event.target.value)} value={source}>
            <option value="作业更正">作业更正</option>
            <option value="考试订正">考试订正</option>
            <option value="课堂练习">课堂练习</option>
            <option value="拍照录题">拍照录题</option>
          </select>
        </label>

        <div className="action-row">
          <button
            className="button button-primary"
            disabled={!canContinue}
            onClick={handleSubmit}
            type="button"
          >
            下一步
          </button>
        </div>
      </div>

      <div className="card">
        <div className="section-head">
          <div>
            <h2>示例题</h2>
            <p className="section-caption">选择一道题，直接进入完整闭环。</p>
          </div>
        </div>

        <div className="sample-grid">
          {sampleQuestions.map((question) => (
            <button
              className={`sample-card ${sampleId === question.id ? 'sample-card-active' : ''}`}
              key={question.id}
              onClick={() => handleUseSample(question)}
              type="button"
            >
              <div className="sample-card-head">
                <div>
                  <strong>{question.title}</strong>
                  <span>{question.scene}</span>
                </div>
              </div>
              <p>{question.prompt}</p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
