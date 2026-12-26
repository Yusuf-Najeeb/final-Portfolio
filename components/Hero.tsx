export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-plane plane-one" />
      <div className="hero-plane plane-two" />
      <div className="hero-plane plane-three" />
      <div className="wrap hero-inner">
        <div>
          <h1>
            Serious software for <em>real-world</em> problems.
          </h1>
          <div className="hero-actions">
            <a className="button button-gold" href="#work">
              View selected work
            </a>
            <a className="button button-ghost" href="#contact">
              Let&apos;s talk
            </a>
          </div>
        </div>
        <p className="hero-summary">
          Full-stack developer and AI engineer based in Abuja GMT +1. I build
          multi-agent AI systems, RAG pipelines and production web apps, and I'm
          open to remote and part-time work.
        </p>
      </div>
    </section>
  );
}
