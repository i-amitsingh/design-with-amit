import { projects } from "../data/projects";

export function Projects() {
  return (
    <section className="section" id="projects" aria-labelledby="projects-heading">
      <h2 id="projects-heading">Selected work</h2>
      <div className="project-grid">
        {projects.map(({ slug, title, description, image, imageAlt }) => (
          <article className="project-card" key={slug}>
            <img className="project-image" src={image} alt={imageAlt} loading="lazy" />
            <div className="project-content">
              <h3>{title}</h3>
              <p>{description}</p>
              <a className="text-link" href={`/works/${slug}`} target="_blank" rel="noopener" aria-label={`Read the ${title} case study (opens in a new tab)`}>
                Read case study <span aria-hidden="true">↗</span>
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
