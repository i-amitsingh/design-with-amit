import { projects, technicalProjects, type Project } from "../data/projects";

export function Projects() {
  return (
    <section className="section" id="projects" aria-labelledby="projects-heading">
      <h2 id="projects-heading">Selected work</h2>
      <ProjectGrid entries={projects} />
      <section id="technical-projects" className="technical-projects" aria-labelledby="technical-projects-heading">
        <h2 id="technical-projects-heading">Technical projects</h2>
        <ProjectGrid entries={technicalProjects} linkLabel="View project details" />
      </section>
    </section>
  );
}

function ProjectGrid({
  entries,
  linkLabel = "Read case study",
}: {
  entries: Project[];
  linkLabel?: string;
}) {
  return (
    <div className="project-grid">
      {entries.map(({ slug, title, description, image, imageAlt, demo }) => (
        <article id={slug} className="project-card" key={slug}>
          {image && <img className="project-image" src={image} alt={imageAlt} loading="lazy" />}
          <div className="project-content">
            <h3>{title}{demo && <span className="demo-status">Live demo</span>}</h3>
            <p>{description}</p>
            <a className="text-link" href={`/works/${slug}`}
              onClick={(event) => {
                if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                history.replaceState({ ...history.state, projectScroll: window.scrollY }, "");
              }}
              aria-label={`${linkLabel} for ${title}`}>
              {linkLabel} <span aria-hidden="true">→</span>
            </a>
          </div>
        </article>
      ))}
    </div>
  );
}
