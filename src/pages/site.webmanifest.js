import { url } from "../lib/site.js";

export function GET() {
  return new Response(JSON.stringify({
    name: "Gotham Web Dev",
    short_name: "GothamWD",
    start_url: url(),
    display: "standalone",
    background_color: "#090d14",
    theme_color: "#090d14",
    icons: [],
  }), { headers: { "Content-Type": "application/manifest+json" } });
}