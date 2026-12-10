"use client";
import { useState } from "react";
import { filters, projects } from "../lib/content";

export default function Work() {
  const [filter, setFilter] = useState("All");
  const visibleProjects =
    filter === "All"
      ? projects
      : projects.filter((project) => project.categories.includes(filter));
  return (
    <section className="section light" id="work">
      <div className="wrap">
        <div className="section-heading">
          <div>
            <h2>Built for the real world.</h2>
          </div>
          <p className="section-note">
            A few systems I&apos;ve designed, built, and shipped across AI,
            backend engineering, and product interfaces.
          </p>
        </div>
        <div className="filters" role="group" aria-label="Filter projects">
          {filters.map((item) => (
            <button
              key={item}
              className={filter === item ? "active" : ""}
              onClick={() => setFilter(item)}
            >
              {item}
            </button>
          ))}
        </div>
        <div className="project-grid">
          {visibleProjects.map((project, index) => (
            <article
              className={`project-card ${index === 0 ? "feature" : "project-row"} ${project.image ? "has-image" : "has-visual"}`}
              key={project.title}
            >
              {project.image ? (
                <img src={project.image} alt="" />
              ) : project.visual === "agents" ? (
                <div
                  className="project-visual visual-agents"
                  aria-hidden="true"
                >
                  <span className="visual-label">agent workflow</span>
                  <div className="flow-node node-input">INPUT</div>
                  <div className="flow-line line-one" />
                  <div className="flow-node node-router">ROUTER</div>
                  <div className="flow-line line-two" />
                  <div className="flow-node node-retrieval">RAG</div>
                  <div className="flow-node node-tools">TOOLS</div>
                  <div className="flow-line line-three" />
                  <div className="flow-node node-answer">ANSWER</div>
                </div>
              ) : (
                <div
                  className="project-visual visual-backend"
                  aria-hidden="true"
                >
                  <span className="visual-label">production stack</span>
                  <div className="stack-layer layer-api">API / AUTH</div>
                  <div className="stack-layer layer-worker">WORKERS · MCP</div>
                  <div className="stack-layer layer-data">POSTGRES · REDIS</div>
                  <div className="stack-layer layer-cloud">AZURE / DOCKER</div>
                </div>
              )}
              <div className="project-body">
                <span className="project-label">{project.label}</span>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="tags">
                  {project.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
                {project.href && (
                  <a
                    className="text-link"
                    href={project.href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Live project ↗
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
