import { Code2, Database, PanelsTopLeft, Sparkles } from "lucide-react";

export default function Expertise() {
  return (
    <section className="section ink expertise-section" id="expertise">
      <div className="expertise-wind wind-one" aria-hidden="true" />
      <div className="expertise-wind wind-two" aria-hidden="true" />
      <div className="expertise-wind wind-three" aria-hidden="true" />
      <div className="wrap">
        <div className="section-heading">
          <div>
            <h2>Systems that hold together.</h2>
          </div>
          <p className="section-note">
            I work across the layers that turn an idea into a product people can
            trust: interface, logic, intelligence, and infrastructure.
          </p>
        </div>
        <div className="expertise-grid">
          <article className="expertise-card card-build">
            <div className="expertise-card-head">
              <span className="icon" aria-hidden="true"><Code2 size={21} strokeWidth={1.8} /></span>
              <span className="card-index">01</span>
            </div>
            <h3>Full-Stack Systems</h3>
            <p>
              React, Next.js, Python, FastAPI, REST APIs, authentication, and
              maintainable application architecture.
            </p>
            <div className="expertise-stack">
              <span>Web</span>
              <span>API</span>
              <span>Architecture</span>
            </div>
          </article>
          <article className="expertise-card card-ai">
            <div className="expertise-card-head">
              <span className="icon" aria-hidden="true"><Sparkles size={21} strokeWidth={1.8} /></span>
              <span className="card-index">02</span>
            </div>
            <h3>AI Engineering</h3>
            <p>
              Multi-agent workflows, RAG, document processing, MCP tools, and
              grounded LLM features.
            </p>
            <div className="expertise-stack">
              <span>Agents</span>
              <span>RAG</span>
              <span>Evaluation</span>
            </div>
          </article>
          <article className="expertise-card card-data">
            <div className="expertise-card-head">
              <span className="icon" aria-hidden="true"><Database size={21} strokeWidth={1.8} /></span>
              <span className="card-index">03</span>
            </div>
            <h3>Data &amp; Infrastructure</h3>
            <p>
              PostgreSQL, Redis, Celery, Docker, Terraform, CI/CD,
              observability, Azure, and AWS.
            </p>
            <div className="expertise-stack">
              <span>Cloud</span>
              <span>Data</span>
              <span>Delivery</span>
            </div>
          </article>
          <article className="expertise-card card-product">
            <div className="expertise-card-head">
              <span className="icon" aria-hidden="true"><PanelsTopLeft size={21} strokeWidth={1.8} /></span>
              <span className="card-index">04</span>
            </div>
            <h3>Product Interfaces</h3>
            <p>
              Accessible, responsive interfaces that make complex workflows feel
              clear and useful.
            </p>
            <div className="expertise-stack">
              <span>UX</span>
              <span>Systems</span>
              <span>Clarity</span>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
