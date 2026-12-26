import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

const FEED_URL = "https://medium.com/feed/@yusnaj21";
const OUTPUT_PATH = resolve(process.cwd(), "data/articles.json");
const OVERRIDES_PATH = resolve(process.cwd(), "data/article-overrides.json");
const overrides = existsSync(OVERRIDES_PATH)
  ? JSON.parse(readFileSync(OVERRIDES_PATH, "utf8"))
  : {};

function decodeXml(value = "") {
  return value
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");
}

function getTag(item, tagName) {
  const match = item.match(
    new RegExp(`<${tagName}>([\\s\\S]*?)<\\/${tagName}>`, "i"),
  );
  return decodeXml(match?.[1]?.trim() ?? "");
}

function stripHtml(value) {
  return value
    .replace(/<img[^>]*>/gi, "")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function canonicalizeUrl(value) {
  try {
    const url = new URL(value);
    url.search = "";
    url.hash = "";
    return url.toString();
  } catch {
    return value;
  }
}

function getSummary(content, title) {
  const minimumLength = 90;
  const maximumLength = 220;
  const paragraphs = [...content.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/gi)]
    .map(([, paragraph]) => stripHtml(paragraph))
    .filter(Boolean);
  const titleLower = title.toLowerCase();
  const usableParagraphs = paragraphs.filter(
    (paragraph) =>
      paragraph.length >= minimumLength &&
      !paragraph.toLowerCase().startsWith(titleLower),
  );
  const summary = usableParagraphs[0] || paragraphs.slice(0, 2).join(" ");

  const cleaned = (summary || stripHtml(content)).trim();
  if (cleaned.length <= maximumLength) return cleaned;

  return `${cleaned.slice(0, maximumLength).replace(/\s+\S*$/, "")}…`;
}

function getCoverImage(content) {
  const imageMatch = content.match(/<img[^>]+src=["']([^"']+)["']/i);
  return imageMatch?.[1] ?? "";
}

function getReadTime(content) {
  const words = stripHtml(content).split(/\s+/).filter(Boolean).length;
  return `${Math.max(1, Math.ceil(words / 200))} min read`;
}

const response = await fetch(FEED_URL, {
  headers: { "user-agent": "Najeeb-Yusuf-Portfolio-RSS-Sync/1.0" },
});

if (!response.ok) {
  throw new Error(`Medium RSS request failed: ${response.status}`);
}

const xml = await response.text();
const seenUrls = new Set();
const articles = [...xml.matchAll(/<item>([\s\S]*?)<\/item>/gi)]
  .map(([, item]) => {
    const content =
      getTag(item, "content:encoded") || getTag(item, "description");
    const published = new Date(getTag(item, "pubDate"));
    const title = stripHtml(getTag(item, "title"));
    const href = canonicalizeUrl(getTag(item, "link"));
    const override = overrides[href] ?? {};

    return {
      title,
      type: override.type === "Research" ? "Research" : "Article",
      date: Number.isNaN(published.getTime())
        ? ""
        : String(published.getUTCFullYear()),
      readTime: getReadTime(content),
      summary: override.summary || getSummary(content, title),
      href,
      image: getCoverImage(content),
    };
  })
  .filter((article) => {
    if (!article.href || seenUrls.has(article.href)) return false;
    seenUrls.add(article.href);
    return true;
  });

if (articles.length === 0) {
  throw new Error("Medium RSS feed returned no articles");
}

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, `${JSON.stringify(articles, null, 2)}\n`);
console.log(`Synced ${articles.length} Medium articles to ${OUTPUT_PATH}`);
