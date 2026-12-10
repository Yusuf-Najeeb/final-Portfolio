export default function Growth() {
  return (
    <section className="section growth-section" id="experience">
      <div className="wrap">
        <div className="growth-intro">
          <div>
            <h2>More range. More responsibility.</h2>
          </div>
          <p className="growth-summary">
            The work has moved from making interfaces work to understanding the
            systems, data, and decisions underneath them.
          </p>
        </div>
        <div className="growth-track">
          <article className="growth-step step-foundation">
            <div className="growth-step-top">
              <span className="growth-number">01</span>
              <span className="growth-year">2023</span>
            </div>
            <h3>Frontend foundations</h3>
            <p>
              Started with React and JavaScript, building accessible features
              and learning how good products come together in a team.
            </p>
            <div className="growth-tags">
              <span>React</span>
              <span>JavaScript</span>
              <span>Team delivery</span>
            </div>
          </article>
          <article className="growth-step step-systems">
            <div className="growth-step-top">
              <span className="growth-number">02</span>
              <span className="growth-year">2024 — now</span>
            </div>
            <h3>Production systems</h3>
            <p>
              At GAIA, moved into reusable component systems, API integrations,
              maintainable architecture, and software that has to hold up in
              use.
            </p>
            <div className="growth-tags">
              <span>GAIA</span>
              <span>APIs</span>
              <span>Architecture</span>
            </div>
          </article>
          <article className="growth-step step-horizon">
            <div className="growth-step-top">
              <span className="growth-number">03</span>
              <span className="growth-year">Next horizon</span>
            </div>
            <h3>Intelligent products</h3>
            <p>
              Extending the engineering foundation into AI systems and data
              science: better workflows, better evidence, better decisions.
            </p>
            <div className="growth-tags">
              <span>AI engineering</span>
              <span>Data science</span>
              <span>Learning in public</span>
            </div>
          </article>
        </div>
        <div className="growth-footer">
          <span>Direction of travel</span>
          <div className="growth-line">
            <i />
          </div>
          <strong>From interface to intelligence</strong>
        </div>
      </div>
    </section>
  );
}
