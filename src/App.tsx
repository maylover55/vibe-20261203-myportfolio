import { useEffect, useState } from 'react';
import { BeginnerGuide } from './components/BeginnerGuide';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { LearningPath } from './components/LearningPath';
import { Navbar } from './components/Navbar';
import { ProjectCard } from './components/ProjectCard';
import { PROJECTS, type ProjectLevel } from './data/projects';

type FilterValue = 'all' | ProjectLevel;

const FILTER_OPTIONS: { value: FilterValue; label: string }[] = [
  { value: 'all', label: '전체 보기 (3)' },
  { value: 'beginner', label: '입문 · 웹 기초' },
  { value: 'intermediate', label: '중급 · 데이터/AI' },
  { value: 'advanced', label: '심화 · AI 리서치' },
];

function getInitialTheme(): 'light' | 'dark' {
  if (typeof window === 'undefined') return 'light';
  const saved = window.localStorage.getItem('portfolio-theme');
  if (saved === 'light' || saved === 'dark') return saved;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(getInitialTheme);
  const [filter, setFilter] = useState<FilterValue>('all');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    window.localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  const filteredProjects =
    filter === 'all' ? PROJECTS : PROJECTS.filter((project) => project.level === filter);

  return (
    <div className="app-shell">
      <Navbar
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
      />

      <main>
        <Hero />
        <LearningPath />

        <section id="projects" className="projects-section">
          <div className="container">
            <div className="projects-header">
              <div className="section-header left">
                <span className="section-eyebrow">FEATURED PROJECTS</span>
                <h2>바이브코딩 웹앱 포트폴리오</h2>
                <p>
                  각 프로젝트 카드에서 핵심 기능, 입문자 학습 포인트, GitHub 저장소 및 라이브
                  배포 주소를 모두 확인할 수 있습니다.
                </p>
              </div>

              <div className="filter-group" role="tablist" aria-label="프로젝트 난이도 필터">
                {FILTER_OPTIONS.map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    role="tab"
                    aria-selected={filter === option.value}
                    className={`filter-pill ${filter === option.value ? 'active' : ''}`}
                    onClick={() => setFilter(option.value)}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="projects-grid">
              {filteredProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </div>
        </section>

        <BeginnerGuide />
      </main>

      <Footer />
    </div>
  );
}

export default App;
