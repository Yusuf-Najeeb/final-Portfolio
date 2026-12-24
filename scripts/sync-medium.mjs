import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

const FEED_URL = "https://medium.com/feed/@yusnaj21";
const OUTPUT_PATH = resolve(process.cwd(), "data/articles.json");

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
const articles = [...xml.matchAll(/<item>([\s\S]*?)<\/item>/gi)].map(
  ([, item]) => {
    const content =
      getTag(item, "content:encoded") || getTag(item, "description");
    const published = new Date(getTag(item, "pubDate"));

    return {
      title: stripHtml(getTag(item, "title")),
      type: "Article",
      date: Number.isNaN(published.getTime())
        ? ""
        : String(published.getUTCFullYear()),
      readTime: getReadTime(content),
      summary: stripHtml(content).slice(0, 220).trim(),
      href: getTag(item, "link"),
      image: getCoverImage(content),
    };
  },
);

if (articles.length === 0) {
  throw new Error("Medium RSS feed returned no articles");
}

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, `${JSON.stringify(articles, null, 2)}\n`);
console.log(`Synced ${articles.length} Medium articles to ${OUTPUT_PATH}`);
