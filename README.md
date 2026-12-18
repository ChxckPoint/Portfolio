# Matthew Archer — Engineering Portfolio

This is the complete, independently hostable static website. Nothing in the
site requires an AI service, a database, a paid API, or a build step.

## Preview on your computer
1. Extract the ZIP into a folder.
2. Open that folder in VS Code (or your preferred editor).
3. Open a terminal in the folder and run:
   - Windows: `py -m http.server 8000`
   - macOS/Linux: `python3 -m http.server 8000`
4. In a browser, open http://localhost:8000.
5. Refresh the browser after edits. Stop the server with Ctrl+C.

Use a local server rather than double-clicking the HTML, because the interactive
CAD viewer loads its geometry from badge.bin.

## Customize
- **projects.js** — All project titles, categories, summaries, technical details,
  descriptions, and gallery media. Each project is a separate object. Copy an
  existing object to add a project. Keep commas between objects. The first media
  item is the cover photo. Label projects Personal or Team for the filters.
- **photos/** — Add your photos or videos here and point to them in projects.js.
  Use ordinary JPG, WebP or PNG images and MP4 videos. A video needs type "video"
  and a poster image.
- **index.html** — Intro, name, navigation, and About Me section.
- **styles.css** — Colors, typography, spacing, and responsive layout. The main
  accent color is the CSS variable --a near the top.
- **site-settings.js** — Optional permanent public URL for the QR code.
- **viewer.js / badge.bin** — The interactive CAD viewer and the packed geometry
  of the three badge parts. Edit only if you want to change the viewer itself.

## Publish independently
Upload the contents of this folder to any static web host that you control,
such as GitHub Pages or Cloudflare Pages. The root of your hosted website
should contain index.html, not an additional enclosing directory. No build
command or server is required. You can also connect your own domain.

The QR button generates a downloadable PNG for the current public URL. Set
publicUrl in site-settings.js if you prefer a fixed address. During a local
preview the QR button prompts you to set a public URL. Once you migrate, update
the QR image on your physical badge to use the new public address. The existing
QR image on your badge cannot change automatically.

The included QR encoder runs entirely locally. License notices are in
QR-LICENSE.txt and QR-PACKAGE-LICENSE.txt.
