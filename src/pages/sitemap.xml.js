import { getCollection } from "astro:content";
import { marketingPages } from "../data/marketing.ts";

export async function GET() {
  const posts = await getCollection("posts", ({ data }) => data.status === "published");
  const paths = [
    "",
    ...marketingPages.map((page) => page.path.slice(1)),
    "blog/",
    ...posts.map((post) => `blog/${post.id}/`),
  ];
  const entries = paths.map((path) => `<url><loc>${new URL(`/${path.replace(/^\/+/, "")}`, "https://www.gothamwebdev.com").href.replace(/&/g, "&amp;")}</loc></url>`).join("");
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${entries}</urlset>`, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
}