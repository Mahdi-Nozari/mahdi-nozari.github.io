# Portfolio validation

## Current publication checks — 2026-10-11

The production rebuild and HTML-Proofer pass on 40 HTML files. All ten published projects, three retained drafts, five publications, six About gallery entries and 129 presentation resources pass their existing checks. The updated About page passes 72 browser checks across desktop, mobile and dark-theme mobile scenarios.

Project documents, original image assets, RollyPoly, Robot3D and MSc_pres have no changes in this update. Source and generated output were checked for obsolete page references; unused generated copies and cache entries were cleaned. Changes remain local, with no commit, push or deployment.

## Visual and navigation polish — 2026-10-11

Implemented the six requested usability refinements and stronger light-theme sketches:

- A shorter mobile hero exposes the beginning of selected research on 390px and 320px phones.
- Project pages open with an existing image and compact links to available papers, presentations, demonstrations, reports or related work.
- Project figures and the About gallery open in a native image dialog at original resolution. Arrow keys and buttons browse distinct images; Escape, Close and backdrop clicks dismiss the dialog and return focus to the opening figure. Background scrolling is locked while it is open, and loading/error states are provided.
- A slim sticky header keeps navigation accessible, includes Contact, and collapses to a menu on narrower screens. Section links on longer projects account for its height.
- Photograph thumbnails fill their frames; diagrams have consistent white backgrounds and padding that preserve annotations.
- The light theme uses darker technical lines and an SVG filter that strengthens the fine finger drawing while retaining its white background. Original image files are unchanged.

Production build, HTML-Proofer (41 HTML files), portfolio inventory and all 129 presentation resource checks pass. The full browser run covers 36 page/viewport scenarios and 808 checks with no failures: both themes, all ten projects on phones, section links, original-resolution viewing, keyboard focus, close controls, saved themes, blocked storage, mobile menus, filters, image loading and overflow. The enlarged-image dialog and final homepage layouts were also visually inspected.

A separate `/preview` build verifies navigation, resource links and original-image targets on all 18 portfolio pages. JavaScript syntax and `git diff --check` pass.

Compared 962 protected tracked files, including RollyPoly, Robot3D, MSc_pres and the existing image assets, against their pre-change hashes: all unchanged. All 13 project documents retain their original text, with section headings added to six published projects and the three MSc presentation/viewer links relocated to the resource toolbar. All ten published projects, three drafts, five publications and six About gallery entries remain.

Changes are local; no commit, push or deployment was made. Screenshots and reports are in `.test-results/browser/`, including `masters-project-viewer.png` and `dark-masters-project-viewer.png`.

## Dark theme update — 2026-10-10

Added a cyan/violet dark theme and an accessible moon/sun button in the portfolio header. Light remains the default. A saved choice is applied before the stylesheet paints and persists across page navigation and reloads. Switching also works for the current page when browser storage is unavailable. The original photo files and colors are retained; the hero uses browser-only SVG/CSS filters to blend paper backgrounds and add restrained lighting.

Production build, HTML-Proofer (41 HTML files), portfolio inventory, and presentation resource checks pass. The full light/dark browser run passes 25 page/viewport scenarios and 409 checks, including keyboard toggling, saved preference, light/dark layouts, mobile menus, project filters and content pages. A final homepage run passes 9 scenarios and 162 checks after the drawing filter adjustment, including the storage-blocked fallback.

No project/content documents, original image files, RollyPoly, Robot3D, MSc_pres or shared presentation styles/scripts were modified by this theme update. All 368 tracked protected files retain their original hashes.

Browser screenshots and reports are in `.test-results/browser/`, including `dark-home-desktop.png` and `dark-home-mobile.png`.

## Original light redesign

Validated on 2026-10-07.

The main portfolio now uses a custom light Jekyll layout based on concept H. Chirpy and its unused configuration, contact/share data, asset submodule and post-history hook have been removed. Superseded mockups, old audit evidence, an accidental Git-log file, and the unused root Vite cache were cleaned up. The selected H mockups remain as excluded design references; they are never used by the website.

## Preserved content and protected files

- All 10 published project pages remain at their existing URLs.
- All 3 unfinished posts remain in the repository with their existing unpublished status.
- All 5 publications and their links remain.
- Education, work and teaching experience, awards, skills, languages, CV links, report links, collaborators, contact information and Teams remain.
- The original homepage introduction and all 6 gallery entries moved to About.
- Compared 18 original project/tab document bodies against the saved pre-redesign inventory. Only local image URLs, a YouTube accessibility title, and whitespace differ.
- All 368 tracked files under RollyPoly, including Robot3D, match their original SHA-256 hashes.
- MSc_pres and the shared presentation CSS/JavaScript have no changes.
- Retained the old favicon URL referenced by the standalone exports, avoiding a dependency on Chirpy for that file.

## Checks

- The documented production build command, `tools/test.cmd`, passes.
- HTML-Proofer checks 41 HTML files with no failures.
- Portfolio validation verifies projects, drafts, publications, gallery, custom layouts and local image references.
- Browser regression: 24 page/viewport scenarios, 321 checks, zero failures.
- Browser coverage includes desktop, tablet, 390px and 320px phones, every published project page, all portfolio tabs, About, mobile menu/Escape behavior, project filters, image loading, horizontal overflow, zoom access, JavaScript exceptions and network errors.
- Presentation resource checks: 129 references, zero failures; 9 presentation JavaScript files pass syntax checks.
- The new portfolio JavaScript, retirement worker, and browser test script pass syntax checks.
- A build with `baseurl: /preview` verifies prefixed portfolio links and images on Home, About and a project with raw Markdown links.
- The local preview command starts successfully at http://127.0.0.1:4000/.

The standalone slide decks and 3D viewer were not redesigned or edited. This run verifies their file integrity, resources and syntax; it does not repeat their full interactive browser suite. The existing browser suite can still run them by omitting `BROWSER_TEST_PORTFOLIO`.

## Images and artifacts

Copied 40 existing portfolio image files from the original CDN. All originals remain in `assets/images/`. Smaller local WebP copies in `assets/images/previews/` reduce page transfer sizes; the preview set totals about 2.56 MB. The main site no longer relies on the external portfolio image CDN. Annotated figures use contained thumbnails to keep their labels visible.

Screenshots and browser reports are in `.test-results/browser/`; the temporary source inventory and preservation checks are in `.test-results/redesign/`. Test artifacts and design references are excluded from the published site.

Changes are local; no commit, push or deployment was made. The removed theme submodule entry is staged because Git tracks it as a gitlink.
