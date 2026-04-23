import { hasBreakdown, hasPractice, hasQuestion, hasReason, hasVariants } from '../data/flow';
import { analyzeMistakeReason, getReasonLabel } from '../data/mockServices';

function truncate(text) {
  if (!text) {
    return '还没有录入题目';
  }

  return text.length > 84 ? `${text.slice(0, 84)}...` : text;
}

function getNextAction(session) {
  if (!hasQuestion(session)) {
    return '先录入一道题，系统才会开始给出诊断和训练建议。';
  }

  if (!hasReason(session)) {
    return '下一步先判断错因，后面的变式题会根据这一步来安排。';
  }

  if (!hasBreakdown(session)) {
    return '把你当时怎么想的写下来，系统才知道问题卡在了哪里。';
  }

  if (!hasPractice(session)) {
    return '至少完成一题同类训练，再进入复盘页，学习结果会更完整。';
  }

  return '这轮记录已经成形，可以直接进入复盘页查看学习总结。';
}

export default function SessionSnapshot({ session }) {
  const stepsFilled = (session.steps || []).filter((step) => step.trim()).length;
  const practicedCount = Object.values(session.variantResponses || {}).filter(
    (response) => response.status && response.status !== 'unstarted'
  ).length;
  const analysis = hasReason(session)
    ? analyzeMistakeReason({
        reason: session.reason,
        steps: session.steps,
        prompt: session.prompt,
      })
    : null;

  return (
    <aside className="snapshot-stack">
      <div className="snapshot-card">
        <div className="snapshot-head">
          <div>
            <span className="snapshot-kicker">本次学习单</span>
            <p className="snapshot-title">{truncate(session.prompt)}</p>
          </div>
          <span className="snapshot-badge">{hasQuestion(session) ? '进行中' : '未开始'}</span>
        </div>

        <div className="snapshot-grid">
          <div>
            <span className="snapshot-label">错因</span>
            <p>{hasReason(session) ? getReasonLabel(session.reason) : '待诊断'}</p>
          </div>
          <div>
            <span className="snapshot-label">拆解</span>
            <p>{hasBreakdown(session) ? `${stepsFilled} 条已记录` : '待填写'}</p>
          </div>
          <div>
            <span className="snapshot-label">训练</span>
            <p>{hasVariants(session) ? `${practicedCount} / ${session.variants.length}` : '待生成'}</p>
          </div>
          <div>
            <span className="snapshot-label">来源</span>
            <p>{session.source || '未填写'}</p>
          </div>
        </div>
      </div>

      <div className="snapshot-card snapshot-card-accent">
        <span className="snapshot-kicker">下一步引导</span>
        <p className="snapshot-footnote">{getNextAction(session)}</p>
        {analysis ? (
          <>
            <div className="snapshot-divider" />
            <span className="snapshot-label">当前训练方向</span>
            <p className="snapshot-footnote">{analysis.focus}</p>
          </>
        ) : null}
        {hasPractice(session) ? (
          <>
            <div className="snapshot-divider" />
            <p className="snapshot-footnote">已经有训练记录，复盘页会展示更完整的学习结果。</p>
          </>
        ) : null}
      </div>
    </aside>
  );
}
