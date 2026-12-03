import type { ProjectItem } from '../data/projects';

interface ProjectMockupProps {
  id: ProjectItem['id'];
}

export function ProjectMockup({ id }: ProjectMockupProps) {
  if (id === 'mytodo') {
    return (
      <div className="mockup mockup-todo" aria-hidden="true">
        <div className="mockup-topbar">
          <div className="mockup-dots">
            <span />
            <span />
            <span />
          </div>
          <span className="mockup-filename">MyToDo · localStorage</span>
        </div>
        <div className="mockup-todo-body">
          <div className="mockup-todo-tabs">
            <span className="active">전체</span>
            <span>완료</span>
            <span>미완료</span>
          </div>
          <div className="mockup-todo-list">
            <div className="mockup-todo-row done">
              <span className="check checked">✓</span>
              <span className="text">HTML/CSS 레이아웃 잡기</span>
            </div>
            <div className="mockup-todo-row">
              <span className="check" />
              <span className="text">localStorage 저장 연결</span>
            </div>
            <div className="mockup-todo-row">
              <span className="check" />
              <span className="text">GitHub Pages 배포하기</span>
            </div>
          </div>
          <div className="mockup-todo-footer">총 3개 · 완료 1개</div>
        </div>
      </div>
    );
  }

  if (id === 'mydatainsight') {
    return (
      <div className="mockup mockup-insight" aria-hidden="true">
        <div className="mockup-topbar">
          <div className="mockup-dots">
            <span />
            <span />
            <span />
          </div>
          <span className="mockup-filename">sample-data.csv · GPT-4o</span>
        </div>
        <div className="mockup-insight-body">
          <div className="mockup-kpi-row">
            <div className="mockup-kpi">
              <small>Rows</small>
              <strong>35</strong>
            </div>
            <div className="mockup-kpi">
              <small>Cols</small>
              <strong>9</strong>
            </div>
            <div className="mockup-kpi">
              <small>AI Q&amp;A</small>
              <strong>Ready</strong>
            </div>
          </div>
          <div className="mockup-chart">
            <div className="bar" style={{ height: '42%' }} />
            <div className="bar" style={{ height: '74%' }} />
            <div className="bar highlight" style={{ height: '94%' }} />
            <div className="bar" style={{ height: '60%' }} />
            <div className="bar highlight" style={{ height: '85%' }} />
            <div className="bar" style={{ height: '52%' }} />
          </div>
          <div className="mockup-pill-row">
            <span>Recharts</span>
            <span>.md 리포트</span>
            <span>PNG 저장</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mockup mockup-research" aria-hidden="true">
      <div className="mockup-topbar">
        <div className="mockup-dots">
          <span />
          <span />
          <span />
        </div>
        <span className="mockup-filename">R&amp;D TechInsight · 8 Pillars</span>
      </div>
      <div className="mockup-research-body">
        <div className="mockup-search-bar">
          <span>🔍 AI 반도체</span>
          <em>분석 완료</em>
        </div>
        <div className="mockup-grid-8">
          <span>시장 규모</span>
          <span>경쟁사</span>
          <span>가격/스펙</span>
          <span>KSIC 코드</span>
          <span>IPC 분류</span>
          <span>R&amp;D 트렌드</span>
          <span>공급망</span>
          <span>성장성</span>
        </div>
      </div>
    </div>
  );
}
