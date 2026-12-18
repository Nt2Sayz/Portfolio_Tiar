# My Creative Universe

A playful, responsive portfolio built with HTML, CSS, and vanilla JavaScript. Sample projects are placeholders; no personal biography or contact details have been invented.

## Open the site

Open `index.html` in a browser, or open the `Portfolio` folder in Visual Studio Code and use **Open with Live Server**. Every page has its own URL and can be refreshed or opened directly.

## Pages

- `index.html` — intro, banner, featured project links
- `pages/illustration.html` — art gallery and category filters
- `pages/animation.html` — motion and animation projects
- `pages/gamedev.html` — game projects
- `pages/project.html?id=sample-illustration` — reusable project detail page
- `pages/about.html` — editable profile and skills placeholders
- `pages/contact.html` — editable email, social, and commission placeholders

The old `Portfolio.html` file forwards to `index.html` so opening the original file does not show a blank page.

## Add or edit a project

Edit the objects in `data/projects.js`. Each project can include an id, title, category, year, description, thumbnail, cover image, gallery, video, software, role, genre, engine, process, credits, and featured flag. The example cards on gallery and detail pages use this shared data. Optional fields can be left blank. Set image paths relative to the portfolio root, for example `assets/images/illustration/my-drawing.webp`.

Supported category values are `illustration`, `animation`, and `gamedev`. Add image files to `assets/images/illustration/`, `assets/images/animation/`, or `assets/images/gamedev/`. Put MP4 or WebM files in `assets/videos/`, then set the project's `video` value to a relative path such as `assets/videos/my-animation.mp4`. The video source loads only after a visitor presses Play. An HTTPS embed URL can also be used for a hosted video.

## Replace the placeholders

- Replace `assets/images/home/home-banner.png` with the approved Home banner, or update the image path in `index.html`.
- Replace `YOUR LOGO` in each page header with an `<img>` pointing to a logo in `assets/images/profile/` when it is ready.
- Replace `YOUR NAME`, profile copy, email, and social links in `index.html` and `pages/about.html` / `pages/contact.html`.
- Replace sample project data and visual marks in `data/projects.js` with real artwork and project details.

The sample project names, years, role notes, email, and biography text are examples only. Update them before publishing.

## Interactions and accessibility

- Four-category navigation and four-panel page transition, with native browser Back/Forward and direct URL support
- ART category filters and a keyboard-operable lightbox (Escape, Left, Right)
- Video sources load on demand; no sample video is auto-loaded
- Semantic page landmarks, descriptive alt text, visible keyboard focus, and reduced-motion support
- Responsive layouts for desktop and mobile

External font requests fall back to system fonts when unavailable. No frontend framework or package install is required.
