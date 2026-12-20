import ProjectArtwork from './ProjectArtwork';
import { assetUrl, isRealImage, localize } from '../utils';

/** Renders a real project screenshot when available, otherwise a generated illustration. */
export default function ProjectMedia({ project, locale, tr, priority = false }) {
  const title = localize(project.title, locale);

  if (isRealImage(project.image)) {
    const fitClass = project.imageFit === 'contain' ? ' is-contain' : '';
    return (
      <img
        className={`project-img${fitClass}`}
        src={assetUrl(project.image)}
        alt={localize(project.imageAlt, locale) || title}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        draggable="false"
      />
    );
  }

  return (
    <ProjectArtwork
      visual={project.visual}
      label={tr.projects.illustrationAlt(title)}
      note={tr.projects.illustrationNote}
    />
  );
}
