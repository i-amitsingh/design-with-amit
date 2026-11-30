import type { Project } from "../data/projects";

export function CaseStudy({ project }: { project: Project }) {
  const { slug, title, subtitle, description, image, imageAlt, codeLinks, sections } = project;

  const backLink = codeLinks ? "/#technical-projects" : "/#projects";

  const backLabel = codeLinks ? "Back to technical projects" : "Back to work";

  return (
    <article className="study">
      <a className="text-link" href={backLink}>← {backLabel}</a>
      <header className="study-intro">
        <h1>{title}</h1>
        <p className="study-subtitle">{subtitle}</p>
        <p>{description}</p>
        {codeLinks && (
          <div className="study-source-links">
            {codeLinks.map(({ label, url }) => (
              <a className="text-link" key={url} href={url}>{label} <span aria-hidden="true">↗</span></a>
            ))}
          </div>
        )}
      </header>
      {image && <img className="study-cover" src={image} alt={imageAlt} />}
      {sections.map(({ title: heading, text, items, gallery }) => (
        <section className="study-section" key={heading}>
          <h2>{heading}</h2>
          {text && <p>{text}</p>}
          {items && <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>}
          {gallery && (
            <div className={`study-gallery study-gallery--${gallery.name}`}>
              {Array.from({ length: gallery.count }, (_, index) => {
                const src = `/works/${slug}/${gallery.name}-${index + 1}.webp`;
                const label = `${title} ${heading.toLowerCase()}${gallery.count > 1 ? `, image ${index + 1}` : ""}`;
                return (
                  <a href={src} key={src} target="_blank" rel="noreferrer" aria-label={`View full size: ${label}`}>
                    <img src={src} alt={label} loading="lazy" />
                  </a>
                );
              })}
            </div>
          )}
        </section>
      ))}
      <a className="text-link" href={backLink}>← {backLabel}</a>
    </article>
  );
}
