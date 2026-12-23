# APPLICATION ARCHITECTURE
## Interactive Personal Developer Portfolio

**Version:** 1.0  
**Status:** Proposed Architecture

---

## 1. Application Overview

The project is a React-based personal developer portfolio.

The application will use a component-based architecture with reusable React components and Tailwind CSS for styling.

All application functionality and animations will be implemented using React, JavaScript, native CSS and browser APIs.

Vite will be used as the development server and build tool.

## 2. Technology Stack

### Core Technologies

| Technology | Responsibility |
|---|---|
| React | UI and component architecture |
| JavaScript | Application logic |
| Tailwind CSS | Utility-based styling |
| Native CSS | Custom styles and animations |
| HTML5 | Semantic structure |
| Vite | Development and production build |

### Restrictions

No additional frontend frameworks, rendering engines, UI libraries or animation libraries.

## 3. Application Architecture

The application will follow a component-based architecture.

Proposed hierarchy:

App
|
|-- Navbar
|
|-- Main
|   |
|   |-- Hero
|   |   |-- Character
|   |   |-- HeroContent
|   |
|   |-- About
|   |
|   |-- Skills
|   |
|   |-- Projects
|   |   |-- ProjectCard
|   |
|   |-- Experience
|   |
|   |-- MiniGame
|   |
|   |-- Contact
|
|-- Footer

The hierarchy is provisional and may be refined after design research.

## 4. Folder Structure (Current & Proposed)

ai-portfolio/
|
|-- public/
|   |
|   |-- favicon.svg               # Existing starter asset
|   |-- icons.svg                 # Existing starter sprite
|   |-- images/
|   |   |-- character/            # Implemented: celebrate.png, thumbs-up.png (1086×1448)
|   |   |   |-- eye-system/       # Implemented (active): sclera.png, iris.png, face-mask.png, eyelids-closed.png
|   |-- character/                # (proposed / unused)
|   |-- projects/                 # (proposed)
|   |-- icons/                    # (proposed)
|
|-- src/
|   |
|   |-- assets/                   # Existing starter assets (hero.png, react.svg, vite.svg)
|   |
|   |-- components/
|   |   |
|   |   |-- Navbar.jsx            # Implemented
|   |   |-- PortfolioStage.jsx    # Implemented (shared single Character owner, Hero <-> Skills sticky transition)
|   |   |-- Hero.jsx              # Implemented (Hero layout shell; Character owned by PortfolioStage)
|   |   |-- HeroContent.jsx       # Implemented (eyebrow, h1, intro, CTAs, conditional socials)
|   |   |-- Character.jsx         # Implemented (4-layer stationary eye system, dual iris rAF tracking, eyelid-only blink, reactions)
|   |   |-- About.jsx             # Implemented (#about Stage A/B/C state, FLIP trigger, focus & inert coordination)
|   |   |-- AboutInvitation.jsx   # Implemented (organic liquid-glass speech bubble button)
|   |   |-- AboutConversation.jsx # Implemented (liquid-glass dialog, FLIP expansion, message stream, topic chips)
|   |   |-- Skills.jsx            # Implemented (#skills section, active category, one-time reveal state)
|   |   |-- SkillsArc.jsx         # Implemented (open 180° radial arc, keyboard tablist navigation)
|   |   |-- SkillSegment.jsx      # Implemented (SVG arc sector visual + native accessible button)
|   |   |-- SkillDetails.jsx      # Implemented (unboxed editorial skill readout)
|   |   |-- ProjectsTeaser.jsx    # Implemented (main-page #projects teaser linking to /projects)
|   |   |-- projects/             # Implemented (Milestones 1 & 2: /projects gallery & /projects/:slug detail pages)
|   |   |   |-- ProjectsGallery.jsx
|   |   |   |-- CurvedProjectTrack.jsx
|   |   |   |-- ProjectGalleryItem.jsx
|   |   |   |-- ProjectGalleryHeader.jsx
|   |   |   |-- ProjectDetailPage.jsx
|   |   |   |-- ProjectInformation.jsx
|   |   |   |-- ProjectImageViewer.jsx
|   |   |   |-- ProjectThumbnailNavigation.jsx
|   |   |   |-- ProjectStory.jsx
|   |   |-- ProjectCard.jsx       # (proposed)
|   |   |-- Experience.jsx        # (proposed)
|   |   |-- MiniGame.jsx          # (proposed)
|   |   |-- Contact.jsx           # Implemented (liquid-glass form, honest frontend-only validation)
|   |   |-- Footer.jsx            # Implemented (wordmark, nav excluding Experience, copyright, Back to top)
|   |
|   |-- hooks/
|   |   |-- useActiveSection.js   # Implemented (IntersectionObserver active-section tracker)
|   |   |-- useRoute.js           # Implemented (native History API router: /, /projects, /projects/:slug)
|   |   |-- useTheme.js           # Implemented (scoped Dark/Light/System theme persistence for Projects)
|   |   |-- useMousePosition.js   # (proposed)
|   |   |-- useIntersectionObserver.js  # (proposed)
|   |
|   |-- data/
|   |   |-- navigation.js         # Implemented (brand, nav links, Contact CTA, tracked IDs)
|   |   |-- hero.js               # Implemented (Hero copy, CTAs, empty social URLs, character assets & timings)
|   |   |-- skills.js             # Implemented (6 confirmed skill categories, no Cybersecurity or ratings)
|   |   |-- about.js              # Implemented (invitation, intro messages, 4 structured hybrid conversation topics)
|   |   |-- projects.js           # Implemented (5 structured projects; illustrative plates pending real screenshots)
|   |   |-- contact.js            # Implemented (Contact copy, field labels & validation messages)
|   |   |-- projects.js           # (proposed)
|   |
|   |-- styles/
|   |   |-- animations.css        # Implemented (Hero atmosphere, eye layers, stage transition, Skills arc reveal & reduced-motion)
|   |   |-- projects.css          # Implemented (scoped dark/light tokens, concave 3D gallery stage, header & theme controls)
|   |
|   |-- App.css                   # Existing starter styles (unimported)
|   |-- App.jsx                   # Implemented (lifts isAboutOpen, mounts Navbar and PortfolioStage)
|   |-- main.jsx                  # Existing Vite entry
|   |-- index.css                 # Tailwind v4 import, Hero & Navbar tokens, base layer rules
|
|-- .gitignore
|-- eslint.config.js
|-- index.html
|-- package.json
|-- package-lock.json
|-- README.md
|-- vite.config.js                # @vitejs/plugin-react + @tailwindcss/vite + devtools
|
|-- rules.md
|-- design.md
|-- architecture.md
|-- decisions.md
|-- memory.md

Note: Files marked `(proposed)` have not been created yet. Create them only when required by the approved implementation.

## 5. Component Responsibilities

### Navbar.jsx

Responsibilities:

- Display site identity.
- Provide section navigation.
- Handle mobile navigation.
- Indicate active sections when appropriate.

### Hero.jsx

Responsibilities:

- Present the developer introduction.
- Display the main CTA.
- Organise the hero layout.
- Integrate the character component.

### Character.jsx

Responsibilities:

- Display the character.
- Manage character-specific interaction.
- Handle mouse-responsive behaviour.
- Coordinate expressions and animation states.

### About.jsx

Responsibilities:

- Present personal information.
- Display background and development journey.

### Skills.jsx

Responsibilities:

- Display technical skills.
- Organise skill information.
- Support reusable skill presentation.

### Projects.jsx

Responsibilities:

- Display project information.
- Organise the project showcase.
- Integrate reusable project cards.

### ProjectCard.jsx

Responsibilities:

- Present an individual project.
- Display its title, description and technologies.
- Provide relevant project links.

### Experience.jsx

Responsibilities:

- Present academic and professional experience.

### MiniGame.jsx

Responsibilities:

- Manage game state.
- Handle gameplay interactions.
- Display scores.
- Support restart functionality.

### Contact.jsx

Responsibilities:

- Present contact information.
- Handle approved contact interactions.
- Implement form behaviour if a form is approved.

### Footer.jsx

Responsibilities:

- Display footer information.
- Provide relevant navigation and social links.

## 6. React State Management

Use React's built-in state management.

### useState

Use for:

- Mobile navigation state.
- Character expression.
- Interactive menu states.
- Game score.
- Game status.
- Project detail visibility.

### useEffect

Use for:

- Event listener registration.
- Observer lifecycle management.
- Browser interaction synchronisation.

Avoid unnecessary effects.

### useRef

Use for:

- DOM references.
- Character element references.
- Mouse interaction calculations.
- Animation-related references.

### Additional Hooks

useMemo and useCallback may be used when there is a genuine performance or dependency-management benefit.

Do not use hooks unnecessarily.

No external state management library.

## 7. Animation Architecture

All animations will use native CSS and JavaScript.

### CSS

Responsible for:

- Transitions.
- Keyframes.
- Transforms.
- Hover states.
- Character idle animations.
- Visual effects.

### JavaScript

Responsible for:

- Mouse tracking.
- Interactive calculations.
- Scroll observation.
- Animation state changes.
- Interactive gameplay.

### React

Responsible for:

- State-driven interactions.
- Conditional rendering.
- Component behaviour.

Use requestAnimationFrame where appropriate for continuous visual updates.

Prefer transform and opacity for performance-sensitive animations.

## 8. Responsive Architecture

Use Tailwind responsive utilities.

Examples:

- Base styles for mobile.
- sm: for small screens.
- md: for tablets.
- lg: for laptops.
- xl: for desktop.
- 2xl: for large displays.

Use flexible layouts and responsive sizing.

Do not depend exclusively on fixed dimensions.

Ensure every interactive feature has an appropriate touch alternative.

## 9. Data Organisation

Project and skill information should be separated from presentation components where useful.

Example project data:

const projects = [
  {
    id: 1,
    title: "Sri Bhoomi Organics",
    description: "Full-stack e-commerce application",
    technologies: ["React", "Node.js", "MongoDB"]
  }
];

ProjectCard should receive its information through props.

Use stable identifiers for rendered lists.

## 10. Asset Management

Static assets should be organised under public/.

Proposed categories:

- Character assets.
- Project screenshots.
- Personal images.
- Icons.
- Other approved visual assets.

Use descriptive filenames.

Optimise images and avoid unnecessarily large assets.

## 11. Browser APIs

Approved native browser capabilities include:

- IntersectionObserver.
- requestAnimationFrame.
- Mouse events.
- Pointer events.
- Keyboard events.
- Scroll events.
- Element.getBoundingClientRect().
- Element.scrollIntoView().
- CSS custom properties.
- MatchMedia.

Use appropriate cleanup for listeners and observers.

## 12. Performance

- Avoid unnecessary React re-renders.
- Use efficient event handling.
- Avoid continuous state updates for high-frequency pointer movement when DOM refs or CSS variables are more suitable.
- Optimise images.
- Avoid expensive layout calculations.
- Prefer transform and opacity for animations.
- Clean up browser event listeners.
- Keep components appropriately scoped.

## 13. Build and Deployment

Vite will handle:

- Local development.
- Development server.
- Production build.
- Asset bundling.

Deployment platform will be selected and documented separately.

Do not assume a hosting provider or configure deployment without approval.

## 14. Architecture Change Management

This architecture is a proposed initial structure.

Changes may be made when:

- There is a clear technical reason.
- The change improves maintainability.
- The change is required for an approved feature.
- The project owner approves the change.

Significant architectural changes must be recorded in decisions.md.

Update this document when approved architectural changes are implemented.