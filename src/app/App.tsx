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
    const hash = window.location.hash;
    if (!project && hash) document.getElementById(hash.slice(1))?.scrollIntoView();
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
