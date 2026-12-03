import { ArrowDown, Sparkles, Terminal } from 'lucide-react';

export function Hero() {
  return (
    <section id="top" className="hero">
      <div className="container hero-inner">
        <div className="hero-badge">
          <Sparkles size={14} />
          <span>바이브코딩(Vibe Coding) 입문자용 웹앱 쇼케이스</span>
        </div>

        <h1 className="hero-title">
          작은 할 일 앱부터 AI 리서치 도구까지,
          <br />
          <span className="hero-gradient">직접 만들고 배포하며 배우는 3가지 웹앱</span>
        </h1>

        <p className="hero-description">
          코드를 처음 접하는 바이브코딩 입문자도 흐름을 따라가며 이해할 수 있도록{' '}
          <strong>기초 웹(HTML/CSS/JS)</strong>에서 시작해{' '}
          <strong>React 데이터 시각화</strong>, 그리고{' '}
          <strong>AI 심층 분석 워크플로우</strong>까지 단계별로 구현한 개인 포트폴리오입니다.
          모든 프로젝트의 <strong>GitHub 소스코드</strong>와 <strong>실제 배포 링크</strong>를 바로 확인해 보세요.
        </p>

        <div className="hero-actions">
          <a href="#projects" className="btn btn-primary">
            <span>3개 프로젝트 둘러보기</span>
            <ArrowDown size={16} />
          </a>
          <a href="#roadmap" className="btn btn-secondary">
            <Terminal size={16} />
            <span>단계별 학습 흐름 보기</span>
          </a>
        </div>

        <div className="hero-stats">
          <div className="stat-item">
            <strong>3 Apps</strong>
            <span>입문 → 중급 → 심화</span>
          </div>
          <div className="stat-divider" />
          <div className="stat-item">
            <strong>100% Open</strong>
            <span>GitHub 저장소 전체 공개</span>
          </div>
          <div className="stat-divider" />
          <div className="stat-item">
            <strong>Live Demo</strong>
            <span>GitHub Pages · Vercel 배포</span>
          </div>
        </div>
      </div>
    </section>
  );
}
