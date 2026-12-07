const fs = require("node:fs");
const path = require("node:path");

const outputDirectory = path.resolve("dist");
const aliases = {
  "about.html": "about/index.html",
  "contact.html": "contact/index.html",
  "disclaimer.html": "disclaimer/index.html",
  "faq.html": "faq/index.html",
  "hosting.html": "services/managed-hosting/index.html",
  "maintenance.html": "services/website-maintenance/index.html",
  "portfolio.html": "portfolio/index.html",
  "privacy-policy.html": "privacy-policy/index.html",
  "seo.html": "services/local-seo/index.html",
  "services.html": "services/index.html",
  "terms-of-use.html": "terms-of-use/index.html",
  "web-design.html": "services/web-design/index.html",
  "web-development.html": "services/web-development/index.html",
  "blog.html": "blog/index.html",
  "blog/how-to-structure-service-pages-for-local-seo.html": "blog/how-to-structure-service-pages-for-local-seo/index.html",
  "blog/website-speed-wins-that-actually-matter.html": "blog/website-speed-wins-that-actually-matter/index.html",
};

for (const [alias, destination] of Object.entries(aliases)) {
  const sourcePath = path.join(outputDirectory, destination);
  const aliasPath = path.join(outputDirectory, alias);
  if (!fs.existsSync(sourcePath)) {
    throw new Error(`Cannot create legacy URL ${alias}; canonical page is missing: ${destination}`);
  }
  fs.mkdirSync(path.dirname(aliasPath), { recursive: true });
  fs.copyFileSync(sourcePath, aliasPath);
}
