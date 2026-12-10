"use client";
import { useState } from "react";
import { articles } from "../lib/content";

export default function Writing() {
  const [writingPage, setWritingPage] = useState(1);
  const articlesPerPage = 3;
  const pageCount = Math.ceil(articles.length / articlesPerPage);
  const visibleArticles = articles.slice(
    (writingPage - 1) * articlesPerPage,
    writingPage * articlesPerPage,
  );
  return (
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
          {(writingPage === 1 ? visibleArticles.slice(1) : visibleArticles).map(
            (article) => (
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
            ),
          )}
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
            Page {writingPage} of {pageCount}
          </span>
          <button
            type="button"
            onClick={() =>
              setWritingPage((page) => Math.min(pageCount, page + 1))
            }
            disabled={writingPage === pageCount}
            aria-label="Next page"
          >
            Next →
          </button>
        </nav>
      </div>
    </section>
  );
}
