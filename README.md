# Vibe Coding Portfolio 🌟

바이브코딩(Vibe Coding) 입문자가 **기초 웹 개발부터 데이터 시각화, AI 리서치 워크플로우까지** 단계별 성장을 한눈에 살펴보고 직접 체험할 수 있도록 구성한 **React + TypeScript + Vite 포트폴리오 웹 애플리케이션**입니다.

---

## 🎯 프로젝트 개요

- **목적**: 바이브코딩을 처음 시작하는 입문자들에게 "작은 웹앱으로 시작해 실용적인 AI 웹앱으로 확장하는 흐름"을 직관적으로 소개합니다.
- **구성**: 입문자 친화적인 소개 섹션, 3단계 학습 흐름 로드맵, 3개의 핵심 프로젝트 카드(기능 요약·입문 포인트·기술 스택·GitHub 저장소·라이브 배포 링크 포함), 바이브코딩 입문 팁 섹션으로 이루어져 있습니다.

---

## 📦 소개된 프로젝트 (3 Apps)

| 단계 | 프로젝트 | 한 줄 소개 | 주요 기술 스택 | GitHub | 배포 링크 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Step 01 (입문)** | **MyToDo** | HTML/CSS/JS와 `localStorage`만으로 구현한 심플한 할 일 관리 앱 | `HTML5`, `CSS3`, `JavaScript`, `localStorage` | [GitHub](https://github.com/maylover55/vibe-20261129-mytodo) | [GitHub Pages](https://maylover55.github.io/vibe-20261129-mytodo) |
| **Step 02 (중급)** | **MyDataInsight** | CSV 자동 통계, Recharts 시각화, GPT-4o 요약 및 Q&A 대시보드 | `React 19`, `TypeScript`, `Tailwind CSS`, `Zustand`, `Recharts`, `OpenAI GPT-4o` | [GitHub](https://github.com/maylover55/vibe-20261201-my-data-insight) | [Vercel](https://my-data-insight-silk.vercel.app) |
| **Step 03 (심화)** | **MyTechResearch** | 관심 기술의 8개 R&D 핵심 영역 분석 및 Markdown 리포트 생성 웹앱 | `React 19`, `Vite`, `Tailwind CSS`, `OpenAI API`, `localStorage` | [GitHub](https://github.com/maylover55/vibe-20261203-my-tech-research) | [Vercel](https://my-tech-research-lovat.vercel.app) |

---

## ✨ 포트폴리오 주요 기능

1. **입문자 맞춤 소개 & 3단계 학습 로드맵**
   - `MyToDo` → `MyDataInsight` → `MyTechResearch`로 이어지는 난이도별 학습 포인트를 요약 제공합니다.
2. **인터랙티브 프로젝트 카드**
   - 각 프로젝트의 UI 분위기를 담은 미니 프리뷰 목업(Mockup) 제공
   - **입문자가 배울 수 있는 핵심 포인트** 및 접기/펼치기 가능한 상세 기능·폴더 구조 안내
   - **GitHub 링크 & 배포 링크(GitHub Pages / Vercel)** 모두 명시 및 원클릭 URL 복사 버튼 지원
3. **난이도 필터링 & 라이트/다크 테마**
   - 전체 / 입문 / 중급 / 심화 필터 탭으로 원하는 단계의 프로젝트만 모아보기 가능
   - 우측 상단 테마 토글 버튼으로 라이트/다크 모드 전환(`localStorage` 자동 저장)

---

## 🛠 기술 스택

| 구분 | 기술 / 도구 | 용도 |
| :--- | :--- | :--- |
| **프레임워크** | React 19, Vite 6 | SPA UI 구성 및 빠른 개발/빌드 환경 |
| **언어** | TypeScript | 프로젝트 데이터 및 컴포넌트 정적 타입 안전성 |
| **아이콘** | `lucide-react` | 직관적인 UI 및 링크 아이콘 |
| **스타일링** | CSS Variables + Modern Responsive CSS | 라이트/다크 테마 토큰 및 반응형 그리드 레이아웃 |

---

## 📁 프로젝트 구조

```text
Project_10_vibe-20261203-myportfolio/
├── index.html                   # HTML 엔트리 및 웹 폰트 설정
├── package.json                 # 의존성 및 npm 스크립트 정의
├── tsconfig.json                # TypeScript 설정
├── vite.config.ts               # Vite 빌드 설정
├── README.md                    # 포트폴리오 프로젝트 문서 (현재 파일)
├── README_MyToDo.md             # MyToDo 프로젝트 상세 개요
├── README_MyDataInsight.md      # MyDataInsight 프로젝트 상세 개요
├── README_MyTechResearch.md     # MyTechResearch 프로젝트 상세 개요
└── src/
    ├── components/
    │   ├── BeginnerGuide.tsx    # 바이브코딩 입문자 실전 팁 섹션
    │   ├── Footer.tsx           # 하단 푸터 및 프로젝트 바로가기
    │   ├── Hero.tsx             # 상단 소개 히어로 섹션
    │   ├── LearningPath.tsx     # 3단계 학습 흐름 로드맵
    │   ├── Navbar.tsx           # 상단 네비게이션 및 다크 모드 토글
    │   ├── ProjectCard.tsx      # 개별 프로젝트 카드 (기능, 링크, URL 복사)
    │   └── ProjectMockup.tsx    # 프로젝트별 미니 UI 프리뷰 목업
    ├── data/
    │   └── projects.ts          # 3개 프로젝트 메타데이터 및 링크 정의
    ├── App.tsx                  # 메인 페이지 조합, 필터 및 테마 상태 관리
    ├── index.css                # 디자인 토큰, 라이트/다크 테마 및 반응형 스타일
    └── main.tsx                 # React 애플리케이션 마운트 엔트리
```

---

## 🚀 로컬 실행 및 빌드 방법

### 1. 의존성 설치

```bash
npm install
```

### 2. 개발 서버 실행

```bash
npm run dev
```

### 3. TypeScript 검사 및 프로덕션 빌드

```bash
npm run build
```

### 4. 빌드 결과 미리보기

```bash
npm run preview
```

---

## ☁️ 배포 가이드

### Vercel 배포
1. GitHub 저장소에 프로젝트를 푸시합니다.
2. [Vercel](https://vercel.com)에서 해당 저장소를 Import합니다.
   - **Framework Preset**: `Vite`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
3. **Deploy**를 클릭하면 자동으로 프로덕션 URL이 생성됩니다.
