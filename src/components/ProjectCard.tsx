import { Project, themeStyle } from '../data/projects';
import { CardPreview } from './CardPreview';

export function ProjectCard({ project }: { project: Project }) {
  const content = (
    <>
      <CardPreview id={project.id} />
      <div className="card-content">
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        {project.isActive ? (
          <span className="card-cta">{project.ctaLabel || `Åpne ${project.title}`}</span>
        ) : (
          <span className="card-paused">{project.statusBadge || 'Satt på pause'}</span>
        )}
      </div>
    </>
  );

  // Prosjekter på pause har ingen side å åpne, så kortet er ikke en lenke.
  return project.isActive ? (
    <a
      href={project.url}
      className="card themed"
      style={themeStyle(project)}
      {...(project.url.startsWith('https://') && { target: '_blank', rel: 'noopener noreferrer' })}
    >
      {content}
    </a>
  ) : (
    <div className="card themed card-inactive" style={themeStyle(project)}>{content}</div>
  );
}
