"use client";

import { type FormEvent, useEffect, useState } from "react";

type Project = {
  title: string;
  label: string;
  description: string;
  image?: string;
  tags: string[];
  categories: string[];
  href?: string;
  visual?: "agents" | "backend";
};

type Article = {
  title: string;
  type: "Research" | "Article";
  date: string;
  readTime: string;
  summary: string;
  href: string;
};

const projects: Project[] = [
  {
    title: "Mortgage AI Advisory Platform",
    label: "AI ADVISORY PLATFORM · 2026",
    description:
      "A multi-agent advisory system combining LangGraph routing, RAG, document processing, observability, and Azure deployment.",
    tags: ["LangGraph", "FastAPI", "RAG", "Azure"],
    categories: ["AI Systems", "Backend"],
    visual: "agents",
  },
  {
    title: "Meridian Electronics AI Backend",
    label: "BACKEND PRODUCT SYSTEM · 2026",
    description:
      "Production REST API with authentication, background tasks, MCP tools, caching, tests, and deployment.",
    tags: ["Python", "PostgreSQL", "Redis", "MCP"],
    categories: ["Backend", "AI Systems"],
    visual: "backend",
    href: "https://meridian-electronics-omega.vercel.app/",
  },
  {
    title: "Staid Global CMS",
    label: "OPERATIONS DASHBOARD · 2024",
    description:
      "A responsive operations dashboard for tracking customers, staff, and internal activity with actionable data views.",
    image: "/images/Staid_CMS.png",
    tags: ["React", "Tailwind CSS", "MongoDB"],
    categories: ["Interfaces"],
    href: "https://www.staidgloballtd.com/auth",
  },
  {
    title: "JCI ASO Website",
    label: "PUBLIC-FACING WEBSITE · 2023",
    description:
      "A chapter website focused on clean content structure, responsive layouts, and a smooth public experience.",
    image: "/images/JCI_Aso.png",
    tags: ["React", "Node.js", "MongoDB"],
    categories: ["Interfaces"],
    href: "https://jciaso.org/",
  },
  {
    title: "IMS Electrical Website",
    label: "ELECTRICAL SERVICES WEBSITE · 2024",
    description:
      "A service-led website that gives an electrical engineering company a clearer digital presence and a direct path to enquiries.",
    image: "/images/ims.png",
    tags: ["React", "Responsive UI", "Service UX"],
    categories: ["Interfaces"],
    href: "https://ims-new-hxw6.vercel.app/",
  },
];

const filters = ["All", "AI Systems", "Backend", "Interfaces"];
const contactOptions = [
  "Full-stack product",
  "AI engineering",
  "Backend system",
  "Interface design",
  "Something else",
];

const articles: Article[] = [
  { title: "Frontend Technologies", type: "Article", date: "2024", readTime: "5 min read", summary: "The three technologies that shape modern frontend development and how they work together.", href: "https://medium.com/@yusnaj21/frontend-technologies-9ef14f7b5be1?sharedUserId=yusnaj21" },
  { title: "Beyond the Grades: Understanding Student Performance", type: "Research", date: "2024", readTime: "8 min read", summary: "Looking beyond scores to understand the factors that shape student performance.", href: "https://medium.com/@yusnaj21/beyond-the-grades-understanding-student-performance-12c565acbb5e?sharedUserId=yusnaj21" },
  { title: "The Cost of Solving Problems the Wrong Way in Engineering", type: "Article", date: "2026", readTime: "10 min read", summary: "A practical reflection on Big-O, data structures, algorithms, and choosing efficient solutions.", href: "https://medium.com/@yusnaj21/the-cost-of-solving-problems-the-wrong-way-in-engineering-99b5d32acc9d" },
  { title: "Data Storytelling", type: "Article", date: "2025", readTime: "6 min read", summary: "Exploring how clear narratives can make data easier to understand and act on.", href: "https://medium.com/@yusnaj21/data-storytelling-f3074b6c8db8" },
  { title: "Why Research Feels So Hard", type: "Research", date: "2026", readTime: "6 min read", summary: "Learning to approach research with curiosity, focus, and a clearer sense of purpose.", href: "https://medium.com/@yusnaj21/why-research-feels-so-hard-69bb45083741" },
  { title: "Week 1: How Does a Machine Learn Anything?", type: "Research", date: "2025", readTime: "5 min read", summary: "The first step in a learning journey through data science and machine learning.", href: "https://medium.com/@yusnaj21/week-1-how-does-a-machine-learn-anything-10b9e024c7b2" },
];

export default function Home() {
  const [filter, setFilter] = useState("All");
  const [scrolled, setScrolled] = useState(false);
  const [contactStatus, setContactStatus] = useState("");
  const [projectFocus, setProjectFocus] = useState("");
  const [projectOpen, setProjectOpen] = useState(false);
  const [writingPage, setWritingPage] = useState(1);
  const articlesPerPage = 3;
  const writingPageCount = Math.ceil(articles.length / articlesPerPage);
  const visibleArticles = articles.slice(
    (writingPage - 1) * articlesPerPage,
    writingPage * articlesPerPage,
  );

  function handleContactSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") || "");
    const email = String(formData.get("email") || "");
    const project = String(formData.get("project") || "General enquiry");
    const message = String(formData.get("message") || "");
    const subject = encodeURIComponent(`${project} · portfolio enquiry`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`,
    );
    setContactStatus("Opening your email client...");
    window.location.href = `mailto:yusnaj21@gmail.com?subject=${subject}&body=${body}`;
  }
  const visibleProjects =
    filter === "All"
      ? projects
      : projects.filter((project) => project.categories.includes(filter));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <main>
      <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
        <a className="wordmark" href="#top" aria-label="Najeeb Yusuf home">
          <span className="monogram">NY</span>
          <span>NAJEEB YUSUF</span>
        </a>
        <nav className="desktop-nav" aria-label="Primary navigation">
          <a href="#about">About</a>
          <a href="#expertise">Expertise</a>
          <a href="#work">Work</a>
          <a href="#writing">Writing</a>
        </nav>
        <a className="header-cta" href="mailto:yusnaj21@gmail.com">
          Start a conversation <span>↗</span>
        </a>
      </header>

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
            I build production-ready web systems, AI workflows, and clear
            interfaces. I also write about what I learn along the way.
          </p>
        </div>
      </section>

      <section className="section light about-section" id="about">
        <div className="about-schematic" aria-hidden="true">
          <svg viewBox="0 0 720 420" role="presentation">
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
          <span className="notation notation-seven">O(1)</span>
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
              That range helps me see the whole product: what the user needs,
              what the system can support, and what it will take to keep both
              working as the idea grows. I&apos;m also deepening my data science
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
              I work across the layers that turn an idea into a product people
              can trust: interface, logic, intelligence, and infrastructure.
            </p>
          </div>
          <div className="expertise-grid">
            <article className="expertise-card card-build">
              <div className="expertise-card-head">
                <span className="icon">&lt;/&gt;</span>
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
                <span className="icon">✳</span>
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
                <span className="icon">▦</span>
                <span className="card-index">03</span>
              </div>
              <h3>Data & Infrastructure</h3>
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
                <span className="icon">⌁</span>
                <span className="card-index">04</span>
              </div>
              <h3>Product Interfaces</h3>
              <p>
                Accessible, responsive interfaces that make complex workflows
                feel clear and useful.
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
                    <div className="stack-layer layer-worker">
                      WORKERS · MCP
                    </div>
                    <div className="stack-layer layer-data">
                      POSTGRES · REDIS
                    </div>
                    <div className="stack-layer layer-cloud">
                      AZURE / DOCKER
                    </div>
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

      <section className="section growth-section" id="experience">
        <div className="wrap">
          <div className="growth-intro">
            <div>
              <h2>More range. More responsibility.</h2>
            </div>
            <p className="growth-summary">
              The work has moved from making interfaces work to understanding
              the systems, data, and decisions underneath them.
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
                At GAIA, moved into reusable component systems, API
                integrations, maintainable architecture, and software that has
                to hold up in use.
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

      <section className="section light" id="writing">
        <div className="wrap">
          <div className="section-heading">
            <div>
              <h2>Research, notes, and useful questions.</h2>
            </div>
            <p className="section-note">
              A growing library of technical writing from the workbench: things
              I&apos;m building, testing, and trying to understand.
            </p>
          </div>
          <div className="writing-feature">
            <div>
              <span>Featured research</span>
              <h3>{articles[0].title}</h3>
              <p>{articles[0].summary}</p>
              <a
                className="text-link"
                href={articles[0].href}
                target="_blank"
                rel="noreferrer"
              >
                Read on Medium ↗
              </a>
            </div>
            <div className="writing-feature-mark" aria-hidden="true">
              <span>R</span>
              <i />
              <i />
              <i />
            </div>
          </div>
          <div className="writing-list" key={writingPage}>
            {(writingPage === 1
              ? visibleArticles.slice(1)
              : visibleArticles
            ).map((article) => (
              <article key={article.title}>
                <div className="article-meta">
                  <span>{article.type}</span>
                  <span>{article.date}</span>
                  <span>{article.readTime}</span>
                </div>
                <h3>{article.title}</h3>
                <p>{article.summary}</p>
                <a
                  className="text-link"
                  href={article.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  Read article ↗
                </a>
              </article>
            ))}
          </div>
          <nav className="writing-pagination" aria-label="Writing pagination">
            <button
              type="button"
              onClick={() => setWritingPage((page) => Math.max(1, page - 1))}
              disabled={writingPage === 1}
              aria-label="Previous page"
            >
              ← Previous
            </button>
            <span>
              Page {writingPage} of {writingPageCount}
            </span>
            <button
              type="button"
              onClick={() =>
                setWritingPage((page) => Math.min(writingPageCount, page + 1))
              }
              disabled={writingPage === writingPageCount}
              aria-label="Next page"
            >
              Next →
            </button>
          </nav>
        </div>
      </section>

      <section className="contact ink" id="contact">
        <div className="wrap contact-inner">
          <div className="contact-copy">
            <h2>Let&apos;s build something useful.</h2>
            <p>
              Available for thoughtful product work, AI engineering, and
              full-stack systems.
            </p>
            <div className="contact-details">
              <a href="mailto:yusnaj21@gmail.com">yusnaj21@gmail.com ↗</a>
              <a
                href="https://www.linkedin.com/in/najeeb-yusuf-muhammad/"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn ↗
              </a>
              <a
                href="https://github.com/Najeeb-Yusuf"
                target="_blank"
                rel="noreferrer"
              >
                GitHub ↗
              </a>
            </div>
          </div>
          <form className="contact-form" onSubmit={handleContactSubmit}>
            <div className="form-row">
              <label>
                Name
                <input
                  name="name"
                  type="text"
                  placeholder="Your name"
                  required
                />
              </label>
              <label>
                Email
                <input
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  required
                />
              </label>
            </div>
            <label className="custom-select-label">
              What can I help with?
              <input type="hidden" name="project" value={projectFocus} />
              <div className="custom-select">
                <button
                  className={`select-trigger ${projectFocus ? "has-value" : ""}`}
                  type="button"
                  aria-haspopup="listbox"
                  aria-expanded={projectOpen}
                  onClick={() => setProjectOpen((open) => !open)}
                >
                  {projectFocus || "Select a focus"}
                  <span aria-hidden="true">⌄</span>
                </button>
                {projectOpen && (
                  <div
                    className="select-menu"
                    role="listbox"
                    aria-label="Project focus"
                  >
                    {contactOptions.map((option) => (
                      <button
                        key={option}
                        type="button"
                        role="option"
                        aria-selected={projectFocus === option}
                        className={projectFocus === option ? "selected" : ""}
                        onClick={() => {
                          setProjectFocus(option);
                          setProjectOpen(false);
                        }}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </label>
            <label>
              Message
              <textarea
                name="message"
                rows={4}
                placeholder="Tell me a little about the project..."
                required
              />
            </label>
            <div className="form-submit-row">
              <button className="button button-gold" type="submit">
                Send enquiry ↗
              </button>
              <span role="status">{contactStatus}</span>
            </div>
          </form>
        </div>
      </section>
      <a
        className={`back-to-top ${scrolled ? "is-visible" : ""}`}
        href="#top"
        aria-label="Back to top"
      >
        <span>↑</span> Top
      </a>
      <footer className="footer">
        <div className="wrap footer-row">
          <a className="wordmark" href="#top" aria-label="Back to top">
            <span className="monogram">NY</span>
            <span>NAJEEB YUSUF</span>
          </a>
          <nav aria-label="Footer navigation">
            <a href="#about">About</a>
            <a href="#expertise">Expertise</a>
            <a href="#work">Work</a>
            <a href="#writing">Writing</a>
          </nav>
          <div className="footer-socials">
            <a
              href="https://github.com/Najeeb-Yusuf"
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>
            <a
              href="https://www.linkedin.com/in/najeeb-yusuf-muhammad/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn ↗
            </a>
          </div>
          <span className="footer-copy">© 2026 Najeeb Yusuf</span>
        </div>
      </footer>
    </main>
  );
}
