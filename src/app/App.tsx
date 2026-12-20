import { useLayoutEffect } from "react";
import { About } from "./components/About";
import { CaseStudy } from "./components/CaseStudy";
import { Experience } from "./components/Experience";
import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { Navbar } from "./components/Navbar";
import { Projects } from "./components/Projects";

import { allProjects } from "./data/projects";

export default function App() {
  const path = window.location.pathname.replace(/\/$/, "");
  const project = allProjects.find(({ slug }) => path === `/works/${slug}`);

  useLayoutEffect(() => {
    if (project) document.title = `${project.title} | Amit Singh`;
    if (project) return;

    function followSectionLink() {
      const target = document.getElementById(window.location.hash.slice(1));
      if (!target) return;
      history.replaceState(history.state, "", location.pathname + location.search);
      target.scrollIntoView();
    }

    followSectionLink();
    window.addEventListener("hashchange", followSectionLink);
    return () => window.removeEventListener("hashchange", followSectionLink);
  }, [project]);

  return (
    <>
      <Navbar />
      <main className="container">
        {project ? (
          <CaseStudy project={project} />
        ) : (
          <>
            <Hero />
            <Projects />
            <About />
            <Experience />
          </>
        )}
      </main>
      <Footer />
    </>
  );
}
