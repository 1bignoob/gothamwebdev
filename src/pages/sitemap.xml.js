import { getCollection } from "astro:content";
import pages from "../data/pages.json";
import { url } from "../lib/site.js";

export async function GET() {
  const posts = await getCollection("posts", ({ data }) => data.status === "published");
  const paths = ["", ...Object.keys(pages).filter((name) => name !== "index" && name !== "404").map((name) => `${name}.html`), "blog/", ...posts.map((post) => `blog/${post.id}.html`)];
  const entries = paths.map((path) => `<url><loc>${new URL(url(path), "https://www.gothamwebdev.com").href.replace(/&/g, "&amp;")}</loc></url>`).join("");
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${entries}</urlset>`, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
}