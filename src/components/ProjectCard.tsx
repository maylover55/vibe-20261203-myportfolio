import { useState } from 'react';
import {
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  ExternalLink,
  FolderGit2,
  Github,
  Globe,
  Lightbulb,
} from 'lucide-react';
import type { ProjectItem } from '../data/projects';
import { ProjectMockup } from './ProjectMockup';

interface ProjectCardProps {
  project: ProjectItem;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const [expanded, setExpanded] = useState(false);
  const [copiedField, setCopiedField] = useState<'github' | 'deploy' | null>(null);

  const handleCopy = async (url: string, field: 'github' | 'deploy') => {
    try {
      await navigator.clipboard.writeText(url);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 1800);
    } catch {
      // 클립보드 권한 제한 환경에서는 복사 상태만 무시
    }
  };

  return (
    <article
      className="project-card"
      style={{ '--card-accent': project.accentColor } as React.CSSProperties}
    >
      <div className="card-header-meta">
        <span className="step-pill">{project.step}</span>
        <span className="level-pill">{project.levelLabel}</span>
        <span className="deploy-pill">
          <Globe size={12} />
          {project.deployPlatform}
        </span>
      </div>

      <ProjectMockup id={project.id} />

      <div className="card-body">
        <div className="card-title-group">
          <h3>{project.title}</h3>
          <p className="card-subtitle">{project.subtitle}</p>
        </div>

        <p className="card-description">{project.description}</p>

        <div className="learning-box">
          <div className="learning-box-title">
            <Lightbulb size={15} />
            <span>바이브코딩 입문 포인트</span>
          </div>
          <p>{project.learningPoint}</p>
        </div>

        <div className="tech-stack" aria-label="사용 기술 스택">
          {project.techStack.map((tech) => (
            <span key={tech} className="tech-tag">
              {tech}
            </span>
          ))}
        </div>

        <button
          type="button"
          className="features-toggle"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
        >
          <span>주요 기능 및 구조 {expanded ? '접기' : '자세히 보기'}</span>
          {expanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>

        {expanded && (
          <div className="features-panel">
            <ul className="feature-list">
              {project.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
            <div className="structure-note">
              <FolderGit2 size={14} />
              <span>핵심 구조: {project.structureHighlight}</span>
            </div>
          </div>
        )}
      </div>

      <div className="card-links-section">
        <div className="link-url-list">
          <div className="link-url-row">
            <span className="link-label">GitHub</span>
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="link-url-text"
              title={project.githubUrl}
            >
              {project.githubUrl}
            </a>
            <button
              type="button"
              className="copy-btn"
              onClick={() => handleCopy(project.githubUrl, 'github')}
              aria-label={`${project.title} GitHub URL 복사`}
              title="URL 복사"
            >
              {copiedField === 'github' ? <Check size={13} /> : <Copy size={13} />}
            </button>
          </div>

          <div className="link-url-row">
            <span className="link-label">{project.deployPlatform}</span>
            <a
              href={project.deployUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="link-url-text"
              title={project.deployUrl}
            >
              {project.deployUrl}
            </a>
            <button
              type="button"
              className="copy-btn"
              onClick={() => handleCopy(project.deployUrl, 'deploy')}
              aria-label={`${project.title} 배포 URL 복사`}
              title="URL 복사"
            >
              {copiedField === 'deploy' ? <Check size={13} /> : <Copy size={13} />}
            </button>
          </div>
        </div>

        <div className="card-cta-row">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-card btn-github"
          >
            <Github size={16} />
            <span>GitHub 보기</span>
          </a>
          <a
            href={project.deployUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-card btn-deploy"
          >
            <span>배포 앱 열기</span>
            <ExternalLink size={15} />
          </a>
        </div>
      </div>
    </article>
  );
}
