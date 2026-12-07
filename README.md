# Gotham Web Dev Astro

Static Astro version of the Gotham Web Dev site.

## Development

Use Node.js 24 (`nvm use` if using nvm), then run `npm ci` and `npm run dev`. The production build is `npm run build`; its static files are in `dist/`. `npm run preview` serves that build locally.

For a deployment below a path prefix, build with `SITE_BASE=/gothamwebdev/ npm run build`. The default is `/`. Canonical and social URLs retain the existing production domain; review these before changing the production domain. Routes use directory index files, with `404.html` for missing routes. The build script also creates legacy `.html` URL aliases pointing to the new canonical pages.

## GitHub Pages

The GitHub Actions workflow builds and deploys `main` to [GitHub Pages](https://1bignoob.github.io/gothamwebdev/) using the `/gothamwebdev/` base path. It can also be run manually from the Actions tab. In the repository's Pages settings, use GitHub Actions as the source.

## Content

Homepage content is in `src/content-pages/index.astro`. Shared service, industry, service-area, portfolio and pricing data is in `src/data/marketing.ts`; reusable layouts and components are in `src/layouts` and `src/components`. Original CSS, JavaScript and images are in `public/assets`. Blog Markdown is in `src/content/posts`; only posts with `status: published` are built. Use `npm run new-post` and `npm run publish-post` to manage posts.

The office image is from [Unsplash](https://unsplash.com/photos/white-and-black-office-chairs-in-front-of-computer-tables-QckxruozjRg); the skyline image is an existing site asset.

## Review Service

The website review backend is a separate Next.js application in the local `website-review-app/` directory, which is not included in this repository or the static Astro build. The current backend produces mock reports and stores requests locally; it needs a production-ready service and storage before public use.

The review section is hidden unless `REVIEW_APP_ORIGIN` is set when starting or building Astro, for example `REVIEW_APP_ORIGIN=http://localhost:3000 npm run dev`. Once a real service is deployed, set the GitHub Actions repository variable `REVIEW_APP_ORIGIN` to its origin and allow `https://1bignoob.github.io` in the service's `ALLOWED_REVIEW_ORIGINS`. Re-run the workflow to publish the form.

Quote and manual audit requests open the visitor's email application; this site does not submit form data to a backend. Automated website analysis and newsletter subscription are not connected.
The legal pages are a plain-language starting point and should be reviewed by qualified counsel before publication.

## Tests

Install the Playwright Chromium browser with `npx playwright install chromium`, start a preview server, then run `npm run test:smoke`. Set `TEST_BASE_URL` to the preview URL when using a non-default port or base path. If the build used `REVIEW_APP_ORIGIN`, set the same value when running the tests. Tests run headed and save screenshots in `playwright-artifacts/smoke`.