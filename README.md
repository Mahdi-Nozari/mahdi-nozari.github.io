# Mahdi Nozari's portfolio

A custom portfolio at https://mahdi-nozari.github.io/, built with Jekyll, HTML, CSS, and a small JavaScript file. The main site follows the Research Atlas concept, with light and dark neon themes. Its images are Mahdi's existing photographs, CAD renders, and diagrams; generated mockups are design references only and are excluded from publishing.

Use the moon/sun button in the header to switch themes. Dark is the default; the chosen theme is saved across pages and reloads. If browser storage is unavailable, switching still works for the current page. The dark theme uses cyan/violet accents while retaining original photo colors. Its CAD paper background is blended with a browser SVG filter; no image files are modified.

The slim header stays visible while scrolling and includes Contact. Project pages start with an existing image and available research resources. Click a project or About gallery figure to open its original-resolution image; use the arrow keys or buttons to browse, and Escape or Close to dismiss it. Use the viewer's +/? buttons, mouse wheel, or touch pinch to zoom, and drag to inspect details. Fit resets the image; +, ? and 0 also work from the keyboard, with arrow keys panning when zoomed. The viewer restores keyboard focus to the figure and respects the selected theme.

## Preview locally on Windows

Install Ruby 3.3 with Devkit, Bundler, and Python 3. From this repository:

```powershell
bundle install
.\tools\serve.cmd
```

Open http://127.0.0.1:4000/. The server rebuilds changes and reloads the browser. Stop it with Ctrl+C. Command Prompt also supports `tools\serve.cmd`.

To preview an existing `_site` build without Ruby/Bundler, run `tools\preview.cmd`.
This copies the current `assets/robot-viewer/` package into `_site` before starting
the Python server. Use it after replacing the prebuilt viewer folder; the Python
server alone does not rebuild or copy source files. Other site changes still need
a Jekyll build. Refresh the browser with Ctrl+F5 after starting the preview.

## Test before pushing

```powershell
.\tools\test.cmd
```

This builds the production site, checks internal links, images and scripts, verifies the project and content inventory, and validates the presentation resources. On Windows the validator uses Git for Windows' libcurl DLL if available. For other installations, set `LIBCURL_PATH` to the installed `libcurl-4.dll`.

For browser checks with Node.js 22+ and Edge:

```powershell
$env:BROWSER_TEST_PORTFOLIO = "1"
$env:BROWSER_TEST_ALL_PROJECTS = "1"
$env:BROWSER_TEST_THEMES = "1"
node tools/check-browser.mjs _site
```

This checks desktop, tablet and phone layouts in both themes, keyboard theme switching, saved preferences, unavailable browser storage, sticky navigation, mobile homepage pacing, section links, original-resolution image viewing and keyboard focus, the mobile menu, every project page, filters, images, horizontal overflow, JavaScript errors and network failures. Results and screenshots are saved in `.test-results/browser/`. Set `BROWSER_PATH` for a different Chrome/Edge executable.

To include the standalone slides and 3D viewer in the original browser regression suite, remove `BROWSER_TEST_PORTFOLIO`. Those files were not redesigned.

On Linux/macOS use `bash tools/test.sh` and `bash tools/run.sh -p` after installing the Ruby dependencies and Python 3.

## Edit the portfolio

To update the CV, replace `CV/Mahdi Nozari - CV.pdf` with the new PDF, keeping the same filename, then commit and push it. All CV links use this file through `cv_url` in `_config.yml`.

- `index.html`: short introduction and featured research.
- `_data/featured.yml`: the three homepage project links.
- `_data/navigation.yml`: main navigation.
- `_data/project_resources.yml`: paper, report, presentation and demo links shown below project covers.
- `_data/publications.yml`: publication titles, authors, venues, paper URLs and optional project slugs for the compact publication list.
- `_posts/`: all project content, including three retained unpublished drafts.
- `_tabs/`: research listing, publications, experience, teams and contact.
- `about.html`: the original homepage introduction and six-image gallery.
- `_layouts/` and `_includes/`: shared HTML.
- `assets/css/site.css`: light/dark palettes, neon accents and responsive layout.
- `assets/js/site.js`: saved theme choice, mobile navigation, project filters, section index, image viewer and retirement of the old portfolio cache.

Existing URLs such as `/My-Projects/`, `/Biography/`, and `/posts/MSc/` remain valid. All ten published projects, five publications, CV links, reports, teaching, awards, skills and collaborations are retained.

Project front matter supports `area` for filtering and `preview` for a thumbnail and project cover. Use `preview_fit: contain` for diagrams; photographs fill card frames. The `published: false` drafts stay in the repository until their content is ready.

Original portfolio images are in `assets/images/`; smaller WebP versions are in `assets/images/previews/`. The portfolio layout uses these smaller copies without modifying the originals. The media filter adds `data-full-src` pointing to the matching original, which the viewer loads only when opened. Keep the filename case exact. New image previews can be exported with an image editor; Pillow was used for the initial conversions. No image generation is part of the site build.

The legacy favicon at `assets/img/favicons/favicon.ico` is retained because the standalone exports reference it. `sw.min.js` retires the previous Chirpy service worker and clears only its `chirpy-*` caches.

## Protected standalone pages

- `/RollyPoly/`: project slides.
- `/RollyPoly/Robot3D/`: interactive robot.
- `/MSc_pres/`: thesis presentation.

RollyPoly, Robot3D, MSc_pres and their shared presentation CSS/JavaScript are unchanged by the portfolio redesign. Their compiled files and existing publication exclusions remain intact.

## Publish with GitHub Pages

In **Settings > Pages > Build and deployment**, set **Source** to **GitHub Actions**. Commit and push to `main` or `master`. The workflow builds, validates and deploys the static artifact. Keep `.nojekyll` out of the source root; the workflow creates it in the built artifact.

See [validation notes](tools/website-validation.md) for the redesign checks.

## License

The repository retains the original [MIT license](LICENSE) and its attribution.


## Search visibility

Search metadata is generated by Jekyll SEO Tag, with a single portfolio JSON-LD graph in `_includes/search-structured-data.html`. It identifies Mahdi Nozari as a Person, connects the official professional profiles, identifies the About page as a ProfilePage, and supplies article authorship and project breadcrumbs. Structured data describes the portfolio entry rather than claiming sole authorship of every underlying research project.

Every main page has a specific description. `hide_description: true` keeps a metadata-only summary out of the visible page heading. Keep titles and descriptions accurate and readable; do not add keyword lists, fabricated dates, publication status, credentials, or results.

`sitemap.xml` deliberately lists the homepage, About, output tabs and published project entries. Embedded viewers, standalone presentation resources, PDFs and error pages remain outside it. Exclusion from the sitemap is not a noindex directive or an access restriction. Only supply `last_modified_at` when the page was meaningfully updated; missing modification dates are preferable to fabricated dates. The generated robots.txt continues to advertise the same sitemap address. `Information/` remains excluded from both Git and Jekyll output.

`tools/test.cmd` and the GitHub Actions build run `tools/check-search.rb` alongside the existing content checks. It checks sitemap coverage, XML, canonical URLs, unique descriptions and titles, JSON-LD relationships, project breadcrumbs, the Google verification tag, and noindex on the 404 page. It is a local correctness check, not Google's Rich Results Test or evidence of a ranking gain.

After deploying search changes:

1. Confirm the latest GitHub Actions build and deployment succeeded.
2. Inspect the live homepage and About page in Search Console. Use Test live URL, then request indexing for the materially updated pages where appropriate.
3. Submit or resubmit `sitemap.xml` once after substantial sitemap changes. If fetching fails, inspect the detailed error and test the live sitemap; avoid repeatedly removing and resubmitting it.
4. Validate the published About and project URLs with Google's Rich Results Test. Google controls eligibility and search appearance.
5. In Search Console Performance, compare search impressions, clicks, click-through rate and average position over comparable periods. Look separately at name searches and project-topic searches; avoid treating one manual search as a stable ranking measurement.
6. Add the portfolio URL to professional profiles you maintain, such as Google Scholar, LinkedIn and GitHub. Request a portfolio link from an existing institutional profile when appropriate. Do not buy links or create unrelated listings.

The homepage model is still about 13.7 MiB. The iframe uses native lazy loading to avoid blocking the parent load event; above-the-fold frames may still load immediately. Further payload reduction belongs in the original model source project. It should be measured on real mobile hardware with PageSpeed Insights and, when available, Search Console Core Web Vitals. No performance score or search-position improvement is implied by a successful local build.
