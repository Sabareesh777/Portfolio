# PROJECT DECISIONS
## Interactive Personal Developer Portfolio

**Version:** 1.0  
**Purpose:** Maintain a permanent record of significant project decisions.

---

## Decision Status Definitions

- ACCEPTED: Approved and established.
- PROPOSED: Suggested but awaiting approval.
- REJECTED: Considered and not selected.
- SUPERSEDED: Replaced by a newer decision.

---

## DEC-001: Use React for Frontend Development

**Status:** ACCEPTED

**Decision:**

Use React to build the portfolio.

**Reason:**

React provides reusable components, state management and a structured approach to interactive interfaces.

---

## DEC-002: Use Tailwind CSS for Styling

**Status:** ACCEPTED

**Decision:**

Use Tailwind CSS as the primary styling approach.

**Reason:**

It provides responsive utilities and consistent styling while allowing custom CSS when needed.

---

## DEC-003: Use JavaScript

**Status:** ACCEPTED

**Decision:**

Use JavaScript rather than introducing TypeScript.

**Reason:**

Maintain the project's chosen React and JavaScript development approach.

---

## DEC-004: Use Vite

**Status:** ACCEPTED

**Decision:**

Use Vite as the development server and build tool.

**Reason:**

It provides a lightweight React development environment.

---

## DEC-005: No External Animation Libraries

**Status:** ACCEPTED

**Decision:**

All animations must use native CSS, React and JavaScript.

**Rejected alternatives:**

- GSAP
- Framer Motion
- Anime.js
- Lottie
- AOS

**Reason:**

Maintain complete control over animations, reduce dependencies and understand the implementation.

---

## DEC-006: No Three.js or Other 3D Frameworks

**Status:** ACCEPTED

**Decision:**

Do not use Three.js, React Three Fiber, WebGL frameworks or other 3D rendering engines.

**Reason:**

The project must remain within its approved technology restrictions.

Character interactions should use appropriate image assets, React and native CSS/JavaScript.

---

## DEC-007: Interactive Character-Based Portfolio

**Status:** ACCEPTED

**Decision:**

Use the following website as the primary initial creative reference:

https://interactiveportfoliocharacter.framer.website/

**Reason:**

The reference demonstrates an engaging character-based portfolio experience.

**Important:**

The final portfolio must have an original identity and must not be a direct copy.

---

## DEC-008: Highly Interactive Website

**Status:** ACCEPTED

**Decision:**

The portfolio must include meaningful interactive elements.

**Examples:**

- Character reactions.
- Mouse-responsive effects.
- Interactive navigation.
- Project interactions.
- Scroll-triggered effects.
- Mini-game.

**Reason:**

The website should feel like an interactive experience rather than a static portfolio.

---

## DEC-009: Fully Responsive Website

**Status:** ACCEPTED

**Decision:**

Every section must work across mobile, tablet, laptop and desktop.

**Reason:**

The portfolio must provide a usable experience regardless of screen size.

---

## DEC-010: Section-by-Section Development

**Status:** ACCEPTED

**Decision:**

Develop and approve one section at a time.

**Reason:**

Avoid large unreviewed changes and maintain control over implementation quality.

---

## DEC-011: Documentation-Driven Development

**Status:** ACCEPTED

**Decision:**

Maintain five primary project documents:

- rules.md
- design.md
- architecture.md
- decisions.md
- memory.md

**Reason:**

Provide persistent context and prevent conflicting AI-generated implementation decisions.

---

## DEC-012: External Design Research

**Status:** ACCEPTED

**Decision:**

Use available external research tools, websites and MCP capabilities to discover useful design inspiration.

**Reason:**

Improve the visual quality of the portfolio through informed research.

**Restriction:**

Research findings are recommendations until approved.

---

## DEC-013: Final Design System

**Status:** PROPOSED

**Decision to be made:**

Finalise:

- Colour palette.
- Typography.
- Visual identity.
- Layout system.
- Character design.
- Animation direction.

**Reason:**

These decisions require further design research and evaluation.

---

## DEC-014: Mini-Game Concept

**Status:** PROPOSED

**Decision to be made:**

Select the type of interactive mini-game.

**Reason:**

The game should complement the portfolio rather than distract from its primary purpose.

---

## DEC-015: Deployment Platform

**Status:** PROPOSED

**Decision to be made:**

Select and configure the hosting platform.

**Reason:**

Deployment requirements should be evaluated after the application structure is established.

---

## DEC-016: Tailwind CSS v4 Integration via Vite Plugin

**Status:** ACCEPTED

**Decision:**

Install and configure Tailwind CSS v4 (`tailwindcss` and `@tailwindcss/vite` `^4.3.5`) using the official Vite plugin in `vite.config.js` and `@import "tailwindcss";` in `src/index.css`.

**Reason:**

Implements `DEC-002` cleanly for Vite 8 without legacy Tailwind v3 PostCSS configuration files or extra dependencies.

---

## DEC-017: Floating Dark Capsule Navbar

**Status:** ACCEPTED

**Decision:**

Implement the global Navbar as a restrained, dark-themed floating capsule using:

- Brand identity: `Sabareesh` with monogram `R` (`src/data/navigation.js`).
- Primary desktop links: `About`, `Skills`, `Projects`, `Experience`, centered with `grid-cols-[1fr_auto_1fr]`.
- Distinct high-contrast `Contact` CTA button.
- Compact mobile/tablet capsule (`< 1024px`) with a `44×44px` disclosure toggle, floating navigation panel, full focus management, `Escape`/backdrop/resize dismissal, and `prefers-reduced-motion` support.
- Hand-authored decorative inline SVGs (no icon library).

**Reason:**

Establishes an original, editorial navigation component consistent with the interactive character-based portfolio while keeping all interactions native and accessible.

---

## DEC-018: Editorial Split Stage Hero & Layered SVG Character

**Status:** SUPERSEDED (character artwork & backdrop updated by `DEC-019`)

**Decision:**

Implement the Hero section using:

- **Layout:** Concept A — Editorial Split Stage (`#top`), text left / interactive character stage right on desktop (`>= 1024px`), character visually above headline on mobile and tablet while keeping `HeroContent` first in DOM reading order.
- **Artwork:** Hand-authored layered inline SVG editorial developer portrait (`src/components/Character.jsx`), grounded along the stage bottom edge, with `requestAnimationFrame` eye/head tracking (zero React re-renders per frame), natural randomized blinking, CTA hover/focus expression hints, and click/touch/keyboard expression cycling.
- **Visual tokens:** Dark obsidian canvas (`#0b0b0e`), stage surface (`#121215`), warm off-white ink (`#f4f3ef`), muted gray (`#a6a6ad`), subtle gray (`#7e7e86`), and sparing Warm Amber accent (`#e5a94c`).
- **Typography & content:** Existing system font stack (no external fonts); headline *"Building resilient software with a security-first mindset."*; GitHub and LinkedIn configured in `src/data/hero.js` but hidden until real URLs are provided; no availability status indicator.
- **Performance & accessibility:** Tracking and idle animations pause automatically when off-screen (`IntersectionObserver`), when the tab is hidden (`visibilitychange`), on coarse pointers, and under `prefers-reduced-motion: reduce`.

**Reason:**

Creates a distinctive, personal, lightweight, and accessible first impression that pairs seamlessly with the floating dark capsule Navbar (`DEC-017`) while staying strictly within native browser APIs and approved dependencies.

---

## DEC-019: Four-State Custom Character Artwork & Atmospheric Purple Backdrop

**Status:** ACCEPTED

**Decision:**

Replace the flat inline SVG character from `DEC-018` with the four owner-supplied stylized 3D-style transparent character images aligned onto a uniform `720×920` RGBA canvas in `public/images/character/`:

- `idle.png` — thinking pose, eyes open (default)
- `blink.png` — aligned thinking pose, eyes closed (`150ms` randomized `3–6s` blink while idle)
- `celebrate.png` — raised fist, happy expression (triggered by clicking or keyboard-activating the character)
- `thumbs-up.png` — positive reaction (triggered by the dedicated `"Nice"` accessible button and passive CTA hover/focus hints when no active reaction timer is running)

Display the character large and unboxed directly over a studio-lit deep plum atmospheric Hero backdrop (`#140b1f` → `#211132` → `#100818`), using GPU opacity crossfades, `requestAnimationFrame` pointer shift/tilt (disabled on touch-only devices, off-screen, hidden tab, and `prefers-reduced-motion: reduce`), and non-overlapping reaction timers.

**Reason:**

Delivers the intended expressive character presence and warmth without introducing Three.js, WebGL, or animation libraries.

---

## DEC-020: Independent Pupil Eye-Tracking Rig & Single-Control Expression Cycle

**Status:** SUPERSEDED (artwork & stability architecture updated by `DEC-021`)

**Decision:**

Refine the `DEC-019` Hero character system to make the portrait itself the sole interactive control (removing the separate `"Nice"` button):

- Clicking or keyboard-activating (`Enter`/`Space`) the character immediately alternates between `celebrate` and `thumbs-up`, clearing any previous timer and returning to `idle` after `1800ms` of inactivity (`130ms` opacity crossfade, zero scale jump).
- Implement genuine independent eye tracking on `idle` using a clean-sclera portrait base (`idle-base.png`, original `idle.png` kept intact) plus circular 3D iris/pupil/catchlight layers (`pupil-left.png`, `pupil-right.png`, `40×40` RGBA) clipped to exact bezier eyeball socket paths inside a 1:1 `viewBox="0 0 720 920"` SVG overlay.
- Hide pupil overlays cleanly during blinking (`140ms`), `celebrate`, and `thumbs-up` while preserving cursor target tracking across blinks so gaze resumes seamlessly without snapping.
- Reduce whole-character parallax strictly to `±2.2px` / `±0.45deg` so pupil movement leads.

**Reason:**

Delivers responsive, lifelike interaction and authentic independent eye tracking without WebGL, external animation libraries, or redundant UI controls.

---

## DEC-021: User-Supplied Full-Canvas Eye Assets & Stationary Portrait Stability

**Status:** SUPERSEDED (4-layer mask & eyelid blink architecture adopted in `DEC-022`)

**Decision:**

Replace the artificially generated eye-base/pupil layers and SVG clipping rig from `DEC-020` with the user-supplied full-canvas transparent eye assets stored in `public/images/character/eye-tracking/` (`eye-base.png`, `pupil-left.png`, `pupil-right.png` — saved as lossless PNGs because WebP files/encoders were absent in the workspace):

- Keep `pupil-left.png` and `pupil-right.png` byte-for-byte untouched on their `1086×1448` transparent canvases.
- Align `eye-base.png` (`1087×1447` → `1086×1448`), `blink.png`, `celebrate.png`, and `thumbs-up.png` onto the exact `1086×1448` pupil coordinate frame.
- Remove all whole-character cursor translation, rotation, scaling, and continuous idle breathing so only the two pupil layers move via `requestAnimationFrame` (`±0.95%` X, `±0.34%` Y).
- Eliminate blink/reaction flicker by keeping `eye-base` permanently opaque (`z-0`), pupils steadily layered above (`z-10`), `blink.png` toggling instantaneously (`z-20`, zero desynchronized opacity timeline), and `celebrate` / `thumbs-up` fading cleanly above (`z-30`, `130ms`).

**Reason:**

Preserves authentic user-prepared eye artwork with zero doubled pupils, zero ghost flashing during blinks, and rock-solid portrait stability.

---

## DEC-022: 4-Layer Eye System with Foreground Mask & Eyelid-Only Blinking

**Status:** ACCEPTED

**Decision:**

Adopt the 4-layer stationary portrait eye architecture using the approved assets in `public/images/character/eye-system/`:

- Layer 1 (`z-0`): `sclera.png` (`1086×1448` RGBA) — clean white sclera backing.
- Layer 2 (`z-10`): two independent instances of unmodified `iris.png` (`1254×1254` RGBA, compensated via CSS offset `-49.043%, -49.801%`), moved solely by `requestAnimationFrame` clamped within natural eye openings (`±17.5px / ±7.5px` left, `±16.5px / ±7.0px` right).
- Layer 3 (`z-20`): `face-mask.png` (`1086×1448` RGBA) — stationary transparent portrait mask with eye interiors punched out so real eyelashes, eyelids, and glasses naturally occlude the irises.
- Layer 4 (`z-30`): `eyelids-closed.png` (`1086×1448` RGBA) — aligned eyelid-only blink overlay (`2.8–5.8s` randomized interval, `42ms` close / `120ms` hold / `65ms` open) without swapping the complete portrait.
- Layer 5 (`z-40`): `celebrate.png` and `thumbs-up.png` alternating click/keyboard reaction overlays (`130ms` opacity fade, `1800ms` reset).

Keep the complete portrait 100% stationary at all times (zero cursor tilt, translation, scaling, or breathing).

**Reason:**

Delivers natural behind-glasses eyelid occlusion, eyelid-only blinking with zero full-portrait flicker, and complete portrait stability without WebGL or animation libraries.

---

## DEC-023: Interactive Open Radial Arc Skills Section & Shared Character Stage

**Status:** SUPERSEDED (three-zone layout & cinematic transition adopted in `DEC-024`)

**Decision:**

Implement the `#skills` section with an open 180° curved radial arc instrument and a shared single-instance character wrapper (`PortfolioStage.jsx`):

- **Single Character ownership:** Lift `<Character />`, `characterState`, and `reactionTimerRef` into `PortfolioStage.jsx` wrapping Hero (`#top`) and Skills (`#skills`). On `>= 1024px`, a sticky track glides the exact same `<Character />` smoothly from right (`Hero`) to left (`Skills`) without remounting or losing eye-tracking/blink/reaction state. Travel distance (`track.clientWidth - slot.offsetWidth`) is measured via `useLayoutEffect` + `ResizeObserver` and written to `--char-max-x` in pure `px` so CSS transitions interpolate `px ↔ px` smoothly (`820ms cubic-bezier(0.22, 1, 0.36, 1)`), with `data-ready="true"` enabled one `requestAnimationFrame` after initial layout to prevent an initial load slide-in. On `< 1024px`, the same single instance sits cleanly in normal flow above Hero content.
- **Enlarged mirrored open radial wheel:** 6 large interactive SVG annular arc segments (`172°` span, `3.2°` gaps, `viewBox 620×740`, `cx=368, cy=370, innerR=238, outerR=326`) curving as a left-facing `(` arc opening rightward, sized via `min(100%, calc(min(84svh, 54rem) * 620 / 740))` so the wheel occupies ~78–84% of desktop/laptop viewport height from near top to near bottom.
- **Direct numbered-segment interaction:** Detached outer category labels are removed. The six numbered curved SVG wedges (`01`–`06`) themselves serve as the `role="tab"` controls (`aria-selected`, `aria-controls`, roving `tabIndex`, arrow/`Home`/`End`/`Enter`/`Space`, amber curved-wedge `:focus-visible` outline). Hovering (`pointerType` `mouse`/`pen`), clicking, tapping, or focusing a segment immediately updates the single `activeId` state and central readout; leaving the wheel retains the last active category so hover and click never fight each other. Active segments connect visually to the interior via an amber inner tick, indicator dot, and outer accent arc.
- **Embedded editorial readout & header:** On desktop, the section header (`02 · Capabilities` / `Skills & stack`) and `SkillDetails` readout (`01 / 06`, title, concise neutral description, optional `context`, skills or `"Skills to be added."`) sit right-aligned inside the wide hollow right-side mouth (`w-[60%]`) so the wheel spans the full vertical height. On `< 1024px`, adapts to an enlarged top-facing curved arch (`viewBox 380×196`) with tap-friendly curved wedges (`≥ 47×49px` at `375px`) and the unboxed readout underneath.
- **Opening reveal:** Plays one deliberate CSS reveal spin (`rotate(56deg) scale(0.96) → rotate(0deg) scale(1)`, `880ms`, once per page load via `IntersectionObserver`, disabled under `prefers-reduced-motion: reduce`), locking segment interaction briefly while settling (`onAnimationEnd` + `1050ms` safety fallback).
- **Documented data only:** Separate `src/data/skills.js` supporting `id`, `index`, `label`, `shortLabel`, `description`, `items`, `context`, and `emptyNote` — strictly confirmed technologies (zero percentages/ratings/proficiency claims; `Cybersecurity` intentionally empty until confirmed), preselecting `Programming Languages`.

**Reason:**

Delivers a distinctive, editorial, fully accessible Skills interaction while preserving the 4-layer stationary character eye system and adhering strictly to native React/CSS/browser APIs.

---

## DEC-024: Three-Zone Skills Composition & Cinematic Hero-to-Skills Zoom Transition

**Status:** ACCEPTED

**Decision:**

Reorganize `#skills` into a coordinated three-zone desktop composition with a native CSS zoom-in scene transition from Hero (`#top`):

- **Zone A (Left — Unframed Character):** Retain the single mounted `<Character />` inside `PortfolioStage.jsx`, floating cleanly against the deep plum background with no rectangular border, corner decorations, or label. On desktop Skills (`data-stage="skills"`), glide and scale smoothly via pure `px ↔ px` transforms (`--char-max-x`, `--char-skills-scale`, `--char-skills-y` computed by `ResizeObserver`) into the vertically centered left zone.
- **Zone B (Middle — Tall Radial Wheel):** Tightly frame the open left-curving `(` radial wheel (`viewBox="0 0 394 740"`, `innerR=238, outerR=326`, `172°` span, `~74–84%` viewport height) with six direct hover (`mouse`/`pen`), click, tap, and keyboard `role="tab"` numbered wedges (`01`–`06`) and restrained amber/lavender active indicators.
- **Zone C (Right — Separate Content Panel):** Place the section header (`02 · Capabilities` / `Skills & stack`) and `SkillDetails` readout in a dedicated right-hand editorial column with a subtle vertical divider rail (`.skills-content-rail`), completely outside the wheel's hollow interior, using the six owner-confirmed categories in `src/data/skills.js` (`Programming Languages`, `Frontend Development`, `Backend Development`, `Databases`, `Frameworks & Libraries`, `Tools & Platforms` — `Cybersecurity` removed).
- **Cinematic zoom transition (native CSS only):** Synchronize atmospheric backdrop zoom (`scale(1) → scale(1.08)` clipped inside its own wrapper so `sticky` stays intact), Hero departure (`scale(1.075)` + fade), single-Character glide, wheel reveal (`scale(0.9) rotate(26deg) → settled`), and content panel entry (`translate3d(28px, 0, 0) scale(0.97) → settled`), with clean reverse transitions back to Hero and zero continuous motion after settling. All transitions/animations collapse cleanly under `prefers-reduced-motion: reduce`.
- **Mobile & tablet (`< 1024px`):** Stacked layout — Character first, compact enlarged top-facing curved arch (`≥ 47×49px` touch targets at `375px`), Content Panel directly beneath.

**Reason:**

Separates the character, radial instrument, and editorial content into three balanced visual zones with a cohesive scene transition while preserving the stationary 4-layer eye system, single-instance ownership, and zero external animation dependencies.

---

## DEC-025: Interactive About Section — Hybrid Character Conversation

**Status:** ACCEPTED

**Decision:**

Implement the `#about` section between `#top` (Hero) and `#skills` (Skills) as an interactive liquid-glass conversation hosted by the single shared `<Character />`:

- **Section order & character journey:** Hero (`right`) → About (`center`, shifting slightly left while dialog is open) → Skills (`left`). Owned strictly by `PortfolioStage.jsx` with zero duplicate instances or remounts; zero portrait frames/borders around the character.
- **Opening reaction:** Opening the conversation triggers a brief `thumbs-up` via the existing `reactionTimerRef` mechanism (never interrupting an active reaction; returns naturally to `idle`).
- **Stage A / B / C flow:** Organic liquid-glass invitation bubble beside the centered character → FLIP spatial expansion from the bubble's exact bounding rect (`540ms cubic-bezier(0.22, 1, 0.36, 1)`) over a fixed cinematic scrim (`z-40`, `rgba(9, 4, 15, 0.52)`, `backdrop-filter: blur(12px)`) while selectively blurring/dimming `Navbar`, Hero, Skills, and Stage A with native `inert` (never blurring `<Character />` or the dialog) → hybrid sequential character intro and 4 free-order selectable topics (`What do you actually do?`, `What have you built so far?`, `What are you learning?`, `What happens outside coding?`).
- **Data grounding (`src/data/about.js`):** Mentions `Sri Bhoomi Organics` and `F6 Gym` (`F6 Fitness Studio`) with approved descriptions; `Sign Language Recognition Glove` neutrally scoped without invented hardware/status; approved learning topics without proficiency claims; playful non-fabricated placeholder for outside coding; zero cybersecurity mentions.
- **Selective Gochi Hand typography:** Loaded via Google Fonts `<link>` in `index.html` (`--font-hand: 'Gochi Hand', 'Segoe Print', cursive;`), reserved solely for the invitation supporting cue, first playful opening line, and short handwritten remarks.
- **Accessibility & fallback:** Semantic `role="dialog" aria-modal="true"`, focus trap, `Escape`, `44×44px` close control, outside-click close, `aria-live="polite"`, `inert` background, `.isConnected`-guarded focus restoration, `@supports not (backdrop-filter)` solid-plum fallback, bottom-anchored sheet on mobile, and complete `prefers-reduced-motion` override.

**Reason:**

Introduces Sabareesh playfully and memorably while preserving the single-instance character eye system, native React/CSS stack, and clean section-to-section continuity.

---

## DEC-026: Curved 3D Projects Gallery (`/projects`), Native Routing & Scoped Theme System

**Status:** ACCEPTED

**Decision:**

Implement Milestone 1 of the dedicated Projects experience using zero new dependencies:

- **Routing (`src/hooks/useRoute.js`):** Lightweight native History API router supporting `/`, `/projects`, and `/projects/:slug` (`pushState`, `popstate`, scroll reset, hash anchor support when returning to `/`). No `react-router-dom` installation.
- **Concave amphitheatre 3D gallery (`CurvedProjectTrack.jsx`, `ProjectGalleryItem.jsx`, `ProjectsGallery.jsx`, `ProjectGalleryHeader.jsx`):** Continuous floating-point `virtualIndex` updated via `requestAnimationFrame` lerp directly on DOM transforms (zero React re-renders per frame; `activeIndex` updates only on integer crossings). Neighbouring slides recede in `-Z` and rotate inward (`rotateY(-d * angleStep)`), creating a concave wall with mouse wheel, horizontal trackpad, drag, touch swipe, keyboard (`ArrowLeft`/`ArrowRight`/`Home`/`End`), prev/next buttons, and clean integer snapping.
- **Scoped themes (`src/hooks/useTheme.js`):** Persistent `Dark`, `Light`, and `System` preferences (`localStorage` key `portfolio-projects-theme` + `matchMedia`), applied solely via `data-projects-theme` on `.projects-root` so the main portfolio's deep-plum theme stays isolated and untouched. Theme changes never affect 3D geometry or reset `activeIndex`.
- **Project naming & data (`src/data/projects.js`):** Five projects — `Sri Bhoomi Organics`, `F6 Gym` (alt descriptive name `F6 Fitness Studio`; old naming removed everywhere), `Sign Language Recognition Glove`, `Anomalies Detection`, and `Emergency Ventilator`. Tasteful editorial placeholder tiles mark missing screenshots (`"Preview pending"`).

**Reason:**

Delivers a Folioir-inspired curved 3D project showcase with full input/theme/routing support while strictly maintaining the zero-extra-dependency React + Tailwind + native CSS stack.

---

## DEC-027: Navbar Experience Removal, Liquid-Glass Contact Section & Footer

**Status:** ACCEPTED

**Decision:**

- **Navbar update:** Remove `Experience` from `NAV_LINKS` in `src/data/navigation.js` (`About`, `Skills`, `Projects` remain + `Contact` CTA). `TRACKED_SECTION_IDS` automatically updates to `['about', 'skills', 'projects', 'contact']`.
- **Contact section (`src/components/Contact.jsx`, `src/data/contact.js`):** Implement `#contact` matching the deep-plum visual language with a `.liquid-glass` form card (`Name`, `Email`, `Subject`, `Message`), client-side validation, accessible inline `role="alert"` errors, and an honest frontend-only validated status message (no fake delivery claims since no backend/email service exists).
- **Footer (`src/components/Footer.jsx`):** Editorial closing band after `</main>` with `Sabareesh` / `R` branding, section navigation excluding Experience, conditional verified social links, dynamic current year copyright, and reduced-motion-safe `Back to top` control.

**Reason:**

Keeps navigation aligned with implemented portfolio sections, preserves honesty around static frontend capabilities, and completes the main landing page flow without adding dependencies or touching `/projects` routes.

---

## Decision Management Rules

1. Every significant approved decision must be recorded.
2. Do not silently change accepted decisions.
3. Record the reason behind important choices.
4. Update the status when a decision changes.
5. Do not delete historical decisions.
6. Mark replaced decisions as SUPERSEDED.
7. Ask for approval when a proposed change affects an accepted decision.

## Final Principle

This document is the historical record of why the project is being developed in its current direction.