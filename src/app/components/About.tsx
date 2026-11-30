export function About() {
  return (
    <section className="section split-section" id="about" aria-labelledby="about-heading">
      <h2 id="about-heading">About me</h2>
      <div className="prose">
        <p>
          I’m drawn to products that help people make sense of complex data. On the founding team
          at CRiQ, I lead the product roadmap for a cricket analytics app that turns phone footage
          into 3D ball replays and pitch maps. I work with engineers to decide what we can ship,
          then look at how players and coaches use it to decide what to improve next.
        </p>
        <p>
          I came to product management through design and engineering. At Sophrosyne Technologies,
          I designed screens that helped care teams review ECG waveforms and flagged readings,
          then built the React portal where they could review those readings remotely. Working on
          both sides of that product still shapes how I make decisions about what to build.
        </p>
      </div>
    </section>
  );
}
