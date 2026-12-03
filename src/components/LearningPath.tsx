import { ArrowRight, BarChart3, CheckSquare, Cpu } from 'lucide-react';

const STEPS = [
  {
    step: 'STEP 01',
    title: '웹 기초 & 상태 저장',
    app: 'MyToDo',
    summary: 'HTML·CSS·JS와 localStorage만으로 동작하는 첫 웹앱',
    icon: CheckSquare,
    accent: 'emerald',
  },
  {
    step: 'STEP 02',
    title: 'React & 데이터 시각화',
    app: 'MyDataInsight',
    summary: 'CSV 파싱, Zustand 상태관리, Recharts 차트와 GPT-4o Q&A',
    icon: BarChart3,
    accent: 'blue',
  },
  {
    step: 'STEP 03',
    title: 'AI 리서치 워크플로우',
    app: 'MyTechResearch',
    summary: '8개 영역 기술 분석 프롬프트, 히스토리 및 .md 리포트 생성',
    icon: Cpu,
    accent: 'violet',
  },
] as const;

export function LearningPath() {
  return (
    <section id="roadmap" className="roadmap">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">LEARNING PATH</span>
          <h2>입문자가 따라가기 좋은 3단계 성장 구조</h2>
          <p>
            앞선 프로젝트에서 익힌 개념이 다음 프로젝트의 기반이 되도록 설계했습니다.
          </p>
        </div>

        <div className="roadmap-grid">
          {STEPS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div key={item.step} className="roadmap-card">
                <div className="roadmap-top">
                  <span className={`roadmap-icon ${item.accent}`}>
                    <Icon size={18} />
                  </span>
                  <span className="roadmap-step">{item.step}</span>
                  {idx < STEPS.length - 1 && (
                    <ArrowRight size={16} className="roadmap-arrow" aria-hidden="true" />
                  )}
                </div>
                <h3>{item.title}</h3>
                <p className="roadmap-app">{item.app}</p>
                <p className="roadmap-desc">{item.summary}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
