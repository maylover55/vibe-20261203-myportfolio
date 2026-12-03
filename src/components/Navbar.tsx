import { Code2, Moon, Sun } from 'lucide-react';

interface NavbarProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

export function Navbar({ theme, onToggleTheme }: NavbarProps) {
  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <a href="#top" className="brand">
          <span className="brand-icon">
            <Code2 size={18} />
          </span>
          <span className="brand-text">
            VibeCoding<span className="brand-dot">.</span>Portfolio
          </span>
        </a>

        <nav className="nav-links" aria-label="주요 메뉴">
          <a href="#roadmap">학습 흐름</a>
          <a href="#projects">프로젝트</a>
          <a href="#guide">입문 팁</a>
        </nav>

        <button
          type="button"
          className="theme-toggle"
          onClick={onToggleTheme}
          aria-label={theme === 'dark' ? '라이트 모드로 전환' : '다크 모드로 전환'}
          title={theme === 'dark' ? '라이트 모드' : '다크 모드'}
        >
          {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
          <span>{theme === 'dark' ? '라이트' : '다크'}</span>
        </button>
      </div>
    </header>
  );
}
