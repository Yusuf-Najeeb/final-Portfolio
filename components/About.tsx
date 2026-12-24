export default function About() {
  return (
    <section className="section light about-section" id="about">
      <div className="about-schematic" aria-hidden="true">
          <svg viewBox="0 0 720 420" role="presentation" aria-hidden="true" focusable="false">
          <path d="M38 314 C146 236 168 112 296 154 S470 302 676 78" />
          <path d="M44 352 H670" />
          <path d="M92 82 V352 M92 82 H142" />
          <circle cx="296" cy="154" r="8" />
          <circle cx="470" cy="262" r="8" />
          <circle cx="676" cy="78" r="8" />
        </svg>
        <span className="notation notation-one">O(n log n)</span>
        <span className="notation notation-two">&lt;build /&gt;</span>
        <span className="notation notation-three">Σ systems</span>
        <span className="notation notation-four">O(1)</span>
        <span className="notation notation-five">API → UI</span>
        <span className="notation notation-six">
          if (x) &#123; ship(); &#125;
        </span>
      </div>
      <div className="wrap about-grid">
        <div className="about-copy">
          <h3 className="about-kicker">About Me</h3>
          <h2>
            I build the bridge between ambitious ideas and useful software.
          </h2>
        </div>
        <div className="about-body">
          <p>
            I&apos;m Najeeb Yusuf, a full-stack developer and AI engineer. I
            move comfortably from React and Next.js interfaces to Python and
            FastAPI services, agent workflows, RAG pipelines, and cloud
            deployment.
          </p>
          <p>
            That range helps me see the whole product: what the user needs, what
            the system can support, and what it will take to keep both working
            as the idea grows. I&apos;m also deepening my data science
            foundation so I can make better decisions with data, not just more
            software.
          </p>
          <div className="about-proof" aria-label="Working style">
            <span>
              <strong>01</strong> Product-minded
            </span>
            <span>
              <strong>02</strong> Systems-aware
            </span>
            <span>
              <strong>03</strong> Always learning
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
