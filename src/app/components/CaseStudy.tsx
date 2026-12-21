import { AeroViaEngineering } from "./AeroViaEngineering";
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
      {slug === "aerovia" && (
        <nav className="study-index" aria-label="Case study contents">
          <label htmlFor="study-jump">Jump to section</label>
          <select id="study-jump" value="" onChange={(event) => {
            const heading = document.getElementById(event.target.value);
            heading?.focus({ preventScroll: true });
            heading?.scrollIntoView();
          }}>
            <option value="" disabled>Explore the case study</option>
            {sections.map(({ title }, index) => (
              <option key={title} value={`part-${index}`}>{index + 1}. {title}</option>
            ))}
          </select>
        </nav>
      )}
      {sections.map(({ title: heading, text, items, gallery, figure, benchmark, engineering }, index) => (
        <section className="study-section" key={heading}>
          <h2 id={`part-${index}`} tabIndex={-1}>{heading}</h2>
          {text && <p>{text}</p>}
          {items && <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>}
          {engineering && <AeroViaEngineering />}
          {benchmark && (
            <figure className="benchmark">
              <table>
                <caption>Local response times in milliseconds · 80 requests per operation</caption>
                <thead><tr><th scope="col">Operation</th><th scope="col">Median</th><th scope="col">95th percentile</th><th scope="col">Max</th></tr></thead>
                <tbody>
                  {benchmark.map(([name, median, p95, max]) => (
                    <tr key={name}><th scope="row">{name}</th><td>{median}</td><td>{p95}</td><td>{max}</td></tr>
                  ))}
                </tbody>
              </table>
              <figcaption>Eight local clients made 240 requests. For mock searches, 95% finished within 91 ms. This brief test excluded public networks, airline response times, payment and email delivery.</figcaption>
            </figure>
          )}
          {figure && (
            <figure className="study-figure">
              <a href={`/works/${slug}/${figure.file}.jpg`} target="_blank" rel="noreferrer">
                <img src={`/works/${slug}/${figure.file}.jpg`} alt={figure.alt} loading="lazy" />
              </a>
              <figcaption>{figure.caption}</figcaption>
            </figure>
          )}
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
