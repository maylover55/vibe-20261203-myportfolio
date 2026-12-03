export type ProjectLevel = 'beginner' | 'intermediate' | 'advanced';

export interface ProjectItem {
  id: 'mytodo' | 'mydatainsight' | 'mytechresearch';
  step: string;
  level: ProjectLevel;
  levelLabel: string;
  title: string;
  subtitle: string;
  tagline: string;
  description: string;
  learningPoint: string;
  features: string[];
  techStack: string[];
  structureHighlight: string;
  githubUrl: string;
  deployUrl: string;
  deployPlatform: 'GitHub Pages' | 'Vercel';
  accentColor: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'mytodo',
    step: 'STEP 01',
    level: 'beginner',
    levelLabel: '입문 · 웹 기초',
    title: 'MyToDo',
    subtitle: 'HTML · CSS · JavaScript 핵심 원리 입문 웹앱',
    tagline: '별도 서버나 빌드 도구 없이 브라우저에서 바로 실행하는 할 일 관리 앱',
    description:
      '바이브코딩 입문자가 웹 개발의 필수 3대 요소(HTML/CSS/JavaScript)와 데이터 영속화(localStorage), 상태 필터링의 핵심 원리를 최소한의 코드로 익힐 수 있도록 설계한 할 일 관리 웹 애플리케이션입니다.',
    learningPoint:
      '프레임워크 없이도 DOM 조작, 이벤트 처리, localStorage 저장·복원, 전체/완료/미완료 필터링 로직이 어떻게 동작하는지 한눈에 이해할 수 있습니다.',
    features: [
      '텍스트 입력 후 + 버튼 또는 Enter 키로 즉시 할 일 추가 및 × 버튼 삭제',
      '커스텀 체크박스 완료 토글 및 취소선·투명도 시각 피드백',
      '브라우저 localStorage 자동 저장으로 새로고침 후에도 데이터 유지',
      '전체 / 완료 / 미완료 3가지 상태별 필터링 및 실시간 통계 표시',
    ],
    techStack: ['HTML5', 'CSS3', 'JavaScript', 'localStorage', 'GitHub Pages'],
    structureHighlight: 'index.html · style.css · app.js (빌드 없이 바로 실행)',
    githubUrl: 'https://github.com/maylover55/vibe-20261129-mytodo',
    deployUrl: 'https://maylover55.github.io/vibe-20261129-mytodo',
    deployPlatform: 'GitHub Pages',
    accentColor: '#10b981',
  },
  {
    id: 'mydatainsight',
    step: 'STEP 02',
    level: 'intermediate',
    levelLabel: '중급 · 데이터 & AI',
    title: 'MyDataInsight',
    subtitle: 'CSV 자동 통계 · Recharts 시각화 · GPT-4o Q&A 대시보드',
    tagline: 'CSV만 올리면 스키마 감지부터 AI 요약·차트 생성·질문 답변까지 한 번에',
    description:
      'CSV 파일을 업로드하면 컬럼 타입(number / date / string)과 기초 통계를 자동 분석하고, OpenAI GPT-4o 기반 요약 리포트·대화형 Q&A·Recharts 인터랙티브 차트 시각화를 제공하는 React + TypeScript 웹 앱입니다.',
    learningPoint:
      'React + TypeScript 기반의 Zustand 전역 상태 관리, 커스텀 훅 분리, 토큰을 절약하는 GPT 프롬프트 컨텍스트 구성 및 차트 PNG/리포트(.md) 내보내기 패턴을 배울 수 있습니다.',
    features: [
      '드래그 앤 드롭 CSV 업로드(최대 10MB) 및 35행×9열 샘플 매출 데이터 즉시 체험',
      '검색·정렬·50행 페이지네이션 데이터 테이블과 컬럼별 평균·중앙값·최빈값 통계',
      'GPT-4o 자동 요약 리포트(.md 다운로드) 및 자연어 데이터 Q&A·차트 추천',
      'X/Y축 타입 기반 막대·선·파이·산점도 자동 추천 및 PNG 이미지 저장',
    ],
    techStack: ['React 19', 'TypeScript', 'Tailwind CSS', 'Zustand', 'Recharts', 'OpenAI GPT-4o'],
    structureHighlight: 'pages(Home/Dashboard) · hooks · store(Zustand) · utils',
    githubUrl: 'https://github.com/maylover55/vibe-20261201-my-data-insight',
    deployUrl: 'https://my-data-insight-silk.vercel.app',
    deployPlatform: 'Vercel',
    accentColor: '#3b82f6',
  },
  {
    id: 'mytechresearch',
    step: 'STEP 03',
    level: 'advanced',
    levelLabel: '심화 · AI 리서치 워크플로우',
    title: 'MyTechResearch',
    subtitle: 'R&D TechInsight — 8개 핵심 영역 기술 분석 리서치 웹앱',
    tagline: '기술명 하나로 시장·경쟁사·특허(IPC)·산업분류(KSIC) 보고서까지 자동 생성',
    description:
      'OpenAI GPT API를 활용해 관심 기술의 8개 R&D 핵심 영역을 심층 분석하고, 결과를 카드 UI로 시각화한 뒤 구조화된 Markdown(.md) 리포트로 다운로드할 수 있는 React + Vite 기반 기술 리서치 웹 애플리케이션입니다.',
    learningPoint:
      'API 키 없이도 체험 가능한 샘플 미리보기 모드, 다각도 구조화 프롬프트 설계, localStorage 히스토리(최대 20건) 및 라이트/다크 테마 관리 구조를 익힐 수 있습니다.',
    features: [
      '고체배터리·AI 반도체·양자컴퓨팅 등 추천 키워드 클릭 또는 기술명 직접 입력',
      '시장 규모, 경쟁사, 가격/스펙, KSIC·IPC 코드, R&D 트렌드, 공급망 리스크, 성장성 8대 영역 분석',
      'API 키 미설정 시에도 UI와 리포트를 체험할 수 있는 샘플 미리보기 모드 지원',
      '분석 히스토리 로컬 저장(최대 20건), 라이트/다크 테마 전환 및 .md 보고서 다운로드',
    ],
    techStack: ['React 19', 'Vite', 'Tailwind CSS', 'OpenAI API', 'localStorage', 'Lucide'],
    structureHighlight: 'components · services(gpt/history/theme/report) · utils',
    githubUrl: 'https://github.com/maylover55/vibe-20261203-my-tech-research',
    deployUrl: 'https://my-tech-research-lovat.vercel.app',
    deployPlatform: 'Vercel',
    accentColor: '#8b5cf6',
  },
];
