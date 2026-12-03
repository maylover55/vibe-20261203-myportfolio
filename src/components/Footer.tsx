import { ExternalLink, Github } from 'lucide-react';
import { PROJECTS } from '../data/projects';

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <strong>VibeCoding.Portfolio</strong>
          <p>
            바이브코딩 입문자를 위해 제작한 3단계 웹앱 포트폴리오 페이지입니다.
            <br />
            React · TypeScript · Vite 기반으로 구현되었습니다.
          </p>
        </div>

        <div className="footer-links">
          {PROJECTS.map((project) => (
            <div key={project.id} className="footer-project-links">
              <span className="footer-project-name">{project.title}</span>
              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                <Github size={13} />
                <span>GitHub</span>
              </a>
              <a href={project.deployUrl} target="_blank" rel="noopener noreferrer">
                <ExternalLink size={13} />
                <span>{project.deployPlatform}</span>
              </a>
            </div>
          ))}
        </div>
      </div>
    </footer>
  );
}
