import portrait from "../../assets/Profile_image.jpeg";

export function Hero() {
  return (
    <section className="hero" id="home" aria-labelledby="hero-heading">
      <div>
        <h1 id="hero-heading">I’m <span>Amit Singh.</span></h1>
        <p>I’m a technical product manager with a background in design and engineering. I research user needs, prototype solutions, and work with engineers to ship them.</p>
        <div className="hero-actions">
          <a className="button button-primary" href="#projects">Works</a>
          <a className="button" href="https://cal.com/iamit7245/15min">Book a call</a>
        </div>
      </div>
      <img className="portrait" src={portrait} alt="Amit Singh" width="640" height="640" />
    </section>
  );
}
