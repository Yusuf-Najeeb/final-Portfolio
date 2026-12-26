"use client";
import { useEffect, useState } from "react";
import { articles } from "../lib/content";

export default function Writing() {
  const [writingPage, setWritingPage] = useState(1);
  const [featuredIndex, setFeaturedIndex] = useState(0);
  const articlesPerPage = 3;
  const featuredArticle = articles[featuredIndex] ?? articles[0];
  const remainingArticles = articles.filter((_, index) => index !== featuredIndex);
  const pageCount = Math.ceil(remainingArticles.length / articlesPerPage);
  const visibleArticles = remainingArticles.slice(
    (writingPage - 1) * articlesPerPage,
    writingPage * articlesPerPage,
  );
  useEffect(() => {
    if (articles.length > 1) {
      const now = new Date();
      const dayOfWeek = now.getUTCDay() || 7;
      const thursday = new Date(now);
      thursday.setUTCDate(now.getUTCDate() + 4 - dayOfWeek);
      const yearStart = new Date(Date.UTC(thursday.getUTCFullYear(), 0, 1));
      const weekNumber = Math.ceil(
        ((thursday.getTime() - yearStart.getTime()) / 86400000 + 1) / 7,
      );
      const weekKey = `${thursday.getUTCFullYear()}-${weekNumber}`;
      const weekHash = Array.from(weekKey).reduce(
        (total, character) => total + character.charCodeAt(0),
        0,
      );

      setFeaturedIndex(weekHash % articles.length);
    }
  }, []);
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
            <h3>{featuredArticle.title}</h3>
            <p>{featuredArticle.summary}</p>
            <a
              className="text-link"
              href={featuredArticle.href}
              target="_blank"
              rel="noreferrer"
            >
              Read on Medium ↗
            </a>
          </div>
          <div className="writing-feature-mark">
            {featuredArticle.image ? (
              <img src={featuredArticle.image} alt="" />
            ) : (
              <>
                <span>R</span>
                <i />
                <i />
                <i />
              </>
            )}
          </div>
        </div>
        <div className="writing-list" key={writingPage}>
          {visibleArticles.map((article) => (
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
