# Standalone robot viewer

Reuses the presentation's robot scene, materials and random actuator animation,
without Reveal.js navigation or slide content. The canvas background is transparent.

Build from the presentation workspace:

```powershell
npm.cmd run build:robot-viewer
```

Copy the entire generated `exports/robot-viewer` folder into your website repository
at `assets/robot-viewer`. Keep all generated files together. No npm installation
is needed in the destination website. This includes the model and Draco decoder.

Embed it in the page where you want the robot:

```html
<iframe
  src="/assets/robot-viewer/index.html"
  title="Animated polyhedral soft robot"
  loading="lazy"
  style="display:block; width:100%; height:clamp(320px, 60vw, 650px); border:0; background:transparent;"
></iframe>
```

For a Jekyll page that uses Liquid, the source can instead be
`{{ '/assets/robot-viewer/index.html' | relative_url }}`.

Commit and publish these files through your existing website deployment workflow.
The build task does not change or publish your website. The packaged viewer needs
an HTTP server for local testing; opening its HTML with a file:// URL is insufficient.
To test this workspace's generated folder, start `npm.cmd run dev` and open
`http://localhost:5173/exports/robot-viewer/index.html`.

Drag the model to orbit. The website integration disables wheel, middle-button and pinch zoom in `embed-controls.js`; the generated bundle remains unchanged. The transparent canvas is displayed at a fixed larger scale in `index.html`, with a pentagon loading indicator and a reduced-motion alternative. Up to four actuators inflate
independently, with coral highlights. Animation pauses while the browser tab is
hidden. Changes in the presentation scene require rebuilding and recopying this folder.


Website finish update (2026-11-22): the frame material was rebuilt from
`E:/MastersThesis/MSc_Presentation_Persian` with the optional `metallicFrame`
setting in `threejs/actuator-demo-materials.js`. The scene enables it only when
`data-frame-finish="metallic"` is set on the document. Default presentation
materials are preserved. The build automatically updates the generated bundle reference.

When updating the export, retain this website's HTML shell and `embed-controls.js`
(pentagon loader, transparent canvas presentation, and zoom lock), copy the rebuilt
bundle, and update its script URL. The canvas display scale is 1.1; combined with
the source scene's 0.88 maximum-inflation fit, this leaves the full inflation
envelope within the canvas. The larger iframe maintains the displayed robot size.


Two-state animation
-------------------
The full robot and internal view alternate every 10 seconds. Actuator assemblies
use an 850 ms fragmented glitch transition. The internal view shows animated
English-only callouts from the presentation internal-components slide. Reduced-motion
mode suppresses spatial jitter and callout animation. The source HTML shell,
pentagon loader, 1.1 canvas scale, zoom lock and metallic finish are now included
in every build. Use exports/robot-viewer.zip for future website updates.


Portfolio annotation themes
---------------------------
The website shell loads `theme.js` and `theme.css` before the generated bundle.
The script follows the parent page's `data-theme` attribute, including live
switches; standalone use falls back to the saved `portfolio-theme` preference.
The stylesheet changes callout colors only, preserving their clip paths, size,
layout and animations. Dark uses cyan neon accents; light uses ink/teal colors
without glow. Keep these two integration files and their HTML references when
replacing the generated viewer export. They do not modify the generated bundle.


Corner-sketch layout update (2026-11-23)
--------------------------------------
The portfolio's Design / Simulation / Control / Fabrication sketches live in
`_includes/research-graphic.html`; Simulation and Fabrication are provisional.
The viewer callout rows are centered vertically and offset outward in the
source `showDemoInternalAnnotations()` layout in `threejs/three-scene-full.js`.
The new bundle was rebuilt from that source. Phone callouts use compact widths
and typography; the iframe extends into the page gutters to keep side labels
away from the model. Theme palettes and box clip paths are unchanged.
