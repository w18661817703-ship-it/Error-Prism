import { Link } from 'react-router-dom';
import { useDemo } from '../context/DemoContext';
import { getResumePath } from '../data/flow';

const moduleEntries = [
  { title: '录题', path: '/record', description: '输入题目或拍照录题' },
  { title: '错因', path: '/reason', description: '定位这次为什么错' },
  { title: '拆解', path: '/breakdown', description: '按步骤还原解法' },
  { title: '变式', path: '/variants', description: '练同源变化题' },
  { title: '复盘', path: '/review', description: '收束本轮结果' },
];

export default function HomePage() {
  const { session } = useDemo();
  const hasDraft = Boolean(session.prompt);
  const resumePath = getResumePath(session);

  return (
    <section className="home-layout home-layout-plain">
      <div className="card home-entry-card">
        <div className="home-entry-head">
          <h2>开始一次错题复盘</h2>
          <p>{hasDraft ? '继续当前这一轮' : '从录题开始，直接进入完整闭环'}</p>
        </div>
        <div className="action-row">
          <Link className="button button-primary" to={hasDraft ? resumePath : '/record'}>
            {hasDraft ? '继续' : '开始'}
          </Link>
        </div>
      </div>

      <div className="home-module-grid">
        {moduleEntries.map((entry) => (
          <Link className="home-module-card" key={entry.path} to={entry.path}>
            <strong>{entry.title}</strong>
            <span>{entry.description}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
