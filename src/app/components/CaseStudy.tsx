import type { MouseEvent } from "react";
import type { Project } from "../data/projects";

function returnToWork(event: MouseEvent<HTMLAnchorElement>) {
  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

  // Reuse the homepage history entry so the browser restores its scroll position.
  const from = document.referrer && new URL(document.referrer);
  if (from && from.origin === location.origin && from.pathname === "/" && history.length > 1) {
    event.preventDefault();
    history.back();
  }
}

export function CaseStudy({ project }: { project: Project }) {
  const { slug, title, subtitle, description, image, imageAlt, codeLinks, sections } = project;

  return (
    <article className="study">
      <a className="text-link" href={`/#${slug}`} onClick={returnToWork}>← Back to work</a>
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
      <a className="text-link" href={`/#${slug}`} onClick={returnToWork}>← Back to work</a>
    </article>
  );
}
