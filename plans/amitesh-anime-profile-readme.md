# Amitesh GitHub Profile — Cinematic Prototype and README Package Plan

## Objective

Create two coordinated deliverables for `amitesh013`:

1. A polished, responsive Vite prototype that presents the profile as a cinematic, anime-inspired pirate dossier.
2. A GitHub-ready profile repository package containing a redesigned `README.md`, reusable local SVG artwork, and the existing generated-art assets/workflows preserved byte-for-byte.

The visual language will be an original homage rather than a reproduction of copyrighted properties: dark Japanese crime-cinema composition, bounty-paper ephemera, ocean/pirate motifs, katana-like cuts, halftone ink, and a restrained black–gold–crimson palette. It will not use One Piece characters, logos, Jolly Roger marks, Kill Bill titles, film stills, or copied artwork.

## Established Facts and Decisions

- The implementation target is the current React 19 + Vite 8 + Tailwind CSS v4 scaffold.
- The prototype is a cinematic web interpretation; the README is a faithful static translation adapted to GitHub’s HTML/SVG limitations.
- No backend, database, authentication, private API, or runtime GitHub API call is needed. Profile and project data will be local, typed content.
- Identity and bio:
  - Amitesh Ram / `amitesh013`
  - Computer Science (Data Science) student at VIT Chennai
  - Focus: AI/ML, Computer Vision, Deep Learning, LLMs, and RAG-based applications
- Featured projects:
  1. **AquaSat** — satellite-assisted Chennai reservoir storage estimation and forecasting; Python, React, FastAPI, PostgreSQL/Neon, Sentinel data, XGBoost.
  2. **EcoAudit** — GPS-verified community waste logger; React, Supabase/PostgreSQL, Leaflet, analytics.
  3. **Bull’s Eye** — target image classification with MobileNetV2 transfer learning; Python, TensorFlow/Keras, evaluation and augmentation.
  4. **Stock Market** — TypeScript virtual stock-trading dashboard; React, Express, Firebase, Recharts, and Google GenAI are evidenced by its package manifest.
- Link behavior:
  - All project cards link to their real GitHub repositories.
  - AquaSat and EcoAudit may show live-demo links after those exact URLs are rechecked during implementation.
  - Bull’s Eye is repository-only.
  - Stock Market is repository-only because its currently listed Vercel deployment returns `404 DEPLOYMENT_NOT_FOUND`; do not expose a broken demo CTA.
- Closing CTA uses GitHub and project links only. Do not invent an email address, LinkedIn URL, résumé, availability status, or metrics.
- The uploaded profile repository has no existing project showcase.
- The current README contains the koi once and the commit pet twice; the redesign will intentionally reference each generated asset once while leaving the asset files and workflow files themselves unchanged.
- Protected files from the upload must remain byte-identical:
  - `commit-pet.svg` — SHA-256 `0c04b67c6baee9b4c6d4467a0ff99d9868872bc2f49219bf2b17de80ab0c33a1`
  - `koi/koi.gif` — SHA-256 `dbc0324f99884234eeb582ceb08d99924bad3776720d0524a3cbcbfcb22dc66b`
  - `.github/workflows/commit-pet.yml` — SHA-256 `1bde9a1db49383e7031d4cd8b78b19d20efa9047d4fec8e8e7ffd224cfa68b10`
  - `.github/workflows/koi.yml` — SHA-256 `9c75f75e681843607c1c385b2734b7154d51848185a73b8baab310dc1b9a901e`

## Visual Direction

### Palette

Define a small token set in `src/index.css` and mirror it in the generated SVGs:

- Sumi charcoal: `#11100E`
- Lifted charcoal: `#1B1814`
- Kill-gold: `#F2C230`
- Deep crimson: `#9D1823`
- Aged paper: `#E3C991`
- Warm ivory: `#F3E9D2`
- Ink brown: `#241A13`
- Muted ash: `#8D8578`

Gold is the dominant accent, crimson is reserved for seals, slashes, states, and emphasis, and aged paper is used for dossier/project surfaces. Avoid gradients as the primary styling device; depth should come from layering, hard shadows, grain, ink texture, and line work.

### Typography

- Display: `Bebas Neue` for poster-scale Latin headings.
- Editorial/Japanese accent: `Noto Serif JP`.
- Technical labels: `IBM Plex Mono`.
- Load these public Google fonts through CSS imports placed before the Tailwind import, preserving the repository’s CSS import-order rule.
- Use short Japanese labels only as visual secondary text with an adjacent English meaning; do not use untranslated text as the only navigation or section label.

### Original Artwork System

Create original, reusable SVG/CSS motifs:

- Rising sun disc with imperfect concentric ink rings.
- Abstract wave linework and map-coordinate marks.
- Katana-cut divider: one strong diagonal slash, a thin parallel glint, and a crimson seal.
- Bounty/dossier paper with clipped corners, registration marks, stamp rings, and halftone shadows.
- Small original crest built from a compass, wave, and code brackets—no skull/crossbones or franchise marks.
- Grain/halftone overlays generated with lightweight CSS or SVG patterns; no raster photography is required.

## Prototype Information Architecture

Implement a single-page, semantic profile experience in `src/App.tsx`, extracting focused presentational components and local data where that improves readability.

### 1. Opening Sequence / Hero

- Full-viewport dark stage with a large offset gold sun, abstract waves, film-strip ticks, and a diagonal crimson sword cut.
- Primary text: “AMITESH RAM”.
- Eyebrow: “Computer Science · Data Science · VIT Chennai”.
- Positioning line: “Building intelligent systems where vision, data, and the web meet.”
- A compact capability line covering AI/ML, computer vision, deep learning, LLMs, and RAG.
- Two real actions:
  - “Enter the logbook” scrolls to projects.
  - “GitHub profile” opens `https://github.com/amitesh013`.
- A vertical chapter index on desktop becomes a compact horizontal progress/navigation strip on mobile.

### 2. Field Notes / About

- Split composition: concise biography and a dossier-style “current coordinates” panel.
- Present only verified facts; no fabricated awards, job status, years of experience, or availability.
- Show three focus cards:
  - Machine perception
  - Predictive systems
  - Retrieval and generative AI
- Use original line icons or Lucide icons with accessible labels; do not use emoji.

### 3. Arsenal / Tech Stack

- Organize the verified stack into compact groups rather than a wall of colorful third-party badges:
  - Languages: Python, Java, C, JavaScript, R, SQL
  - AI/ML: TensorFlow, PyTorch, scikit-learn, OpenCV, YOLO, XGBoost
  - Web: React, Node.js, Express, HTML/CSS
  - Data/tools: MySQL, Oracle SQL, Git, GitHub, Jupyter, Colab, VS Code
  - Exploring: Generative AI, LLMs, RAG
- Desktop uses a technical inventory grid crossed by a gold route line; mobile becomes stacked groups with comfortable wrapping.
- Preserve readable text labels instead of relying on logo recognition.

### 4. Bounty Board / Selected Projects

- Four editorial project cards in an asymmetric desktop grid; single-column on mobile.
- Each card includes a sequence number, category, project name, concise evidence-based description, stack chips, repository CTA, and live CTA only where verified.
- Project-specific visual marks remain abstract:
  - AquaSat: reservoir contour/waterline and satellite orbit.
  - EcoAudit: map pin and circular material-flow line.
  - Bull’s Eye: concentric target and camera focus brackets.
  - Stock Market: candlestick/route chart.
- Card content:
  - **AquaSat** — “Satellite-assisted reservoir research for Chennai, combining calibrated Sentinel observations with storage forecasting and a React/FastAPI dashboard.”
  - **EcoAudit** — “A GPS-verified community waste logger with persistent records, map views, live totals, and activity analytics.”
  - **Bull’s Eye** — “A MobileNetV2 transfer-learning study for target classification with augmentation, fine-tuning, and full evaluation.”
  - **Stock Market** — “A TypeScript virtual-trading dashboard combining market visualizations, portfolio flows, Firebase-backed state, and an Express application layer.”
- Do not display stars, forks, accuracy, users, financial returns, or other metrics unless already documented and contextually necessary. Avoid implying the Stock Market deployment is live.

### 5. Living GitHub Art / Activity

- Explain that the koi redraws nightly from public activity and the commit pet is generated by its workflow.
- Render the preserved `koi/koi.gif` and `commit-pet.svg` directly in framed, accessible panels.
- Include current GitHub stat cards in the README package using the existing public stat providers, recolored to the new palette. In the prototype, use designed static facsimile panels or the same image endpoints with graceful loading/fallback treatment; do not misrepresent them as locally computed data.
- Ensure each protected generated asset appears once.

### 6. Final Seal / CTA

- End with a large “Follow the build log” message, GitHub profile action, and a compact repository list.
- Use an original circular crimson hanko-style seal reading “AR / BUILD” rather than a copied Japanese mark.
- No contact form, email capture, or social links beyond verified GitHub/project destinations.

## Interaction and Responsive Behavior

- Use restrained CSS/React motion:
  - Initial hero title reveal via clipped ink panels.
  - Slow sun drift and subtle wave parallax.
  - Section headings enter with a diagonal cut.
  - Project cards lift by a few pixels and expose a gold edge on hover/focus.
  - Chapter navigation tracks the active section with `IntersectionObserver`.
- Respect `prefers-reduced-motion`: remove parallax, looping drift, and large reveals while retaining immediate content visibility.
- All interactions must work by keyboard, with visible custom focus states.
- External links use clear accessible names and safe new-tab attributes.
- Mobile target is approximately 390 px wide:
  - No horizontal scrolling.
  - Hero typography uses `clamp`.
  - The chapter rail becomes an overflow-safe compact navigation strip.
  - Project cards, generated art, and stats stack vertically.
- Wide desktop target is approximately 1440 px:
  - Maintain readable line lengths.
  - Use asymmetry and negative space rather than stretching content edge-to-edge.

## Prototype File Plan

- `src/App.tsx`
  - Page composition, local section metadata, active-section tracking, and all real links.
- `src/components/`
  - `ChapterNav.tsx`
  - `KatanaDivider.tsx`
  - `ProjectCard.tsx`
  - `TechInventory.tsx`
  - `ActivityArt.tsx`
  - Keep components presentational and typed; do not create a generic component framework.
- `src/data/profile.ts`
  - Typed profile facts, stack groups, projects, and URLs, giving both the prototype and package-generation review one auditable source of truth.
- `src/index.css`
  - Font imports, Tailwind import, theme variables, base styles inside `@layer base`, reusable texture/art utilities, responsive behavior, animation keyframes, and reduced-motion handling.
- `public/profile-assets/`
  - Exact copies of `commit-pet.svg` and `koi/koi.gif` for prototype rendering only; their bytes must remain unchanged.
- `package.json` / lockfile
  - Add `lucide-react` only if needed for interface icons. Prefer CSS motion and native observers over adding an animation dependency.

## GitHub-Ready Package

Create an auditable source directory at `profile-package/amitesh013/` and a downloadable archive at `public/downloads/amitesh013-profile-readme.zip`.

### Package Contents

```text
profile-package/amitesh013/
├── .github/
│   └── workflows/
│       ├── commit-pet.yml
│       └── koi.yml
├── assets/
│   ├── hero-banner.svg
│   ├── katana-divider.svg
│   ├── focus-strip.svg
│   ├── projects-banner.svg
│   ├── activity-banner.svg
│   └── footer-seal.svg
├── koi/
│   └── koi.gif
├── README.md
└── commit-pet.svg
```

### README Structure

Use only GitHub-supported Markdown/HTML:

1. Local hero SVG.
2. Short centered identity and focus line.
3. About/field-notes section.
4. Compact tech inventory using HTML tables or wrapping local/remote badges that render in GitHub dark and light themes.
5. Selected-project showcase with four cards represented by robust Markdown/HTML tables and direct repository/live links.
6. Koi and commit-pet panels, each referenced once from their unchanged original paths.
7. GitHub stats/activity images with transparent/dark-compatible parameters and meaningful alt text.
8. Local footer SVG and GitHub profile CTA.

Do not rely on custom CSS, JavaScript, unsupported SVG scripting, `<style>` blocks in Markdown, absolute filesystem paths, or the Vite application. All local image references must resolve relative to the profile repository root.

### SVG Requirements

- Hand-author standard standalone SVG using shapes, paths, patterns, and text with robust fallback font stacks.
- No scripts, embedded external HTML, remote image dependencies, or animation required for the README assets.
- Include `viewBox`, explicit accessible `<title>`/`<desc>`, and scalable dimensions.
- Keep essential information in README text; SVGs are decorative/supportive so the profile remains understandable if images fail.
- Test each SVG as XML and in the browser.

### Preservation and Packaging

- Copy the two generated assets and two workflow files directly from the uploaded archive without reformatting or normalizing line endings.
- Re-run the recorded SHA-256 checks after all work and after creating the zip.
- Generate the zip from `profile-package/amitesh013/` so the archive opens directly as a repository-ready folder.
- Add a visible “Download GitHub package” action in the Vite prototype pointing to `/downloads/amitesh013-profile-readme.zip`.
- Do not alter workflow schedules, action versions, comments, permissions, inputs, or generated media.

## Accessibility and Content Quality

- Use semantic landmarks and ordered heading levels.
- Give decorative SVG/CSS layers `aria-hidden`; give informative images meaningful alt text.
- Maintain WCAG AA contrast for body copy and controls on charcoal and paper surfaces.
- Ensure buttons/links meet a roughly 44 px touch target on mobile.
- Avoid flicker, fast flashes, autoplay audio, cursor hijacking, and motion that blocks reading.
- Keep Japanese typography atmospheric but secondary to clear English content.
- Proofread all descriptions against repository evidence. Explicitly avoid unsupported claims about production readiness, model accuracy, safety, or investment performance.

## Verification

### Prototype

1. Run the repository-prescribed formatter: `pnpm run format`.
2. Run the production build: `pnpm run build`.
3. Inspect the already-running preview at desktop and mobile widths (approximately 1440×1000 and 390×844).
4. Verify:
   - All sections are reachable through chapter navigation.
   - Active-section tracking and scroll actions work.
   - Project cards open the intended repositories.
   - AquaSat/EcoAudit live links are included only if a final request succeeds.
   - The package download action resolves.
   - Koi and commit pet render.
   - Keyboard navigation, focus styling, reduced motion, and no-horizontal-overflow behavior.
   - No console errors attributable to the implementation.

### README Package

1. Parse every local SVG as XML and verify required `viewBox`, title, and description elements.
2. Check every relative path in `README.md` exists with exact case.
3. Scan the README for unsupported/local-only URLs and duplicate generated-art references.
4. Verify the four featured repository URLs and any retained live URLs.
5. Recalculate SHA-256 for the protected files and compare all four hashes to the recorded originals.
6. List the zip and verify it contains the complete profile folder, including dotfiles and workflows.
7. Extract the finished zip into a temporary directory and repeat the path and checksum checks against the extracted copy.

## Acceptance Criteria

- The Vite prototype looks intentional and exhibition-quality at desktop and mobile sizes, with a cohesive dark-charcoal, gold, crimson, aged-paper visual system.
- The presentation feels inspired by Japanese pirate/cinema motifs without copying franchise artwork, names, characters, logos, or film imagery.
- All displayed biographical and project content is evidence-based and all exposed controls work.
- AquaSat, EcoAudit, Bull’s Eye, and Stock Market are showcased with correct links; no broken Stock Market deployment link is shown.
- The README package is directly usable in the `amitesh013/amitesh013` profile repository and does not depend on the Vite app.
- The generated-art assets and workflows are byte-identical to the upload and continue to use their original repository-relative paths.
- The reusable SVG set is local, accessible, valid, and GitHub-compatible.
- Formatting and production build complete successfully, and responsive/accessibility checks reveal no blocking issues.
