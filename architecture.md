# Architecture and Design

## Application
A responsive, single-page React + Vite portfolio served by the existing static web runtime. Semantic sections use in-page anchors; two accessible detail modals present project and certificate information. A browser-side read-only GitHub public REST API request populates the public repository list; errors and empty responses are handled gracefully. No credentials, backend, or database are required.

## Design direction
Cinematic dark botanical editorial design: near-black surfaces, realistic burgundy roses, restrained rose-gold details, and legible warm ivory typography. Keep visuals subordinate to the developer portfolio content, with responsive compositions and reduced-motion accessibility.

### Principles
- Technology, learning, and accurate personal facts are central.
- Preserve the established site brand and section structure.
- Display the owner-supplied portrait and CodeNova certificate as supplied; leave other certificate images absent until originals are shared.
- Distinguish actual photographs/screenshots from decorative concept artwork.

### Composition and motifs
Long editorial scroll with asymmetric hero, portrait-led About section, numbered headings, burgundy dividers, cards, and a vertical achievements timeline. Project cards use responsive panels and stylized conceptual interface artwork, labeled as visual artwork rather than screenshots. The owner's portrait is used in the About section, and the CodeNova certificate is displayed in a proportional image card and enlarged modal. A small decorative hanging lamp lives in the hero's open image area rather than over page content; its accessible button and chain toggle a CSS-driven warm ambient wash.

### Typography and motion
Playfair Display headings, Inter interface/body. Use CSS transitions and IntersectionObserver for staggered section/card reveals; avoid a motion dependency for these lightweight interactions. The hero adds gentle layered entrances, a slow low-amplitude botanical backdrop drift, and a sparse CSS petal motif. Card hover/focus/tap feedback and the lamp's short swing/light crossfade remain restrained. All motion is disabled or simplified for `prefers-reduced-motion`; content is visible if observers are unavailable.

## Project structure
- `client/src/pages/Home.tsx`: site sections, project metadata, GitHub public-repository fetch, and accessible detail modals.
- `client/src/index.css`: palette, responsive layout, cards, project artwork, and modal styling.
- `client/index.html`: page metadata and fonts.
- `client/public/manus-routes.json`: route manifest.
- `client/public/images/khushboo-varshney.jpg`: owner's supplied portrait.
- `client/public/images/dark-rose-reference.jpg`: dark rose photographic background fallback.
- `client/public/certificates/codenova-india-2026.jpg`: original CodeNova certificate image, used unmodified.
- Future Forge and Legacy Portal Injector certificate placeholders remain until the owner provides original images.
