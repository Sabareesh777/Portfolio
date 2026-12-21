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

## 4. Proposed Folder Structure

my-portfolio/
|
|-- public/
|   |
|   |-- images/
|   |-- character/
|   |-- projects/
|   |-- icons/
|
|-- src/
|   |
|   |-- components/
|   |   |
|   |   |-- Navbar.jsx
|   |   |-- Hero.jsx
|   |   |-- Character.jsx
|   |   |-- About.jsx
|   |   |-- Skills.jsx
|   |   |-- Projects.jsx
|   |   |-- ProjectCard.jsx
|   |   |-- Experience.jsx
|   |   |-- MiniGame.jsx
|   |   |-- Contact.jsx
|   |   |-- Footer.jsx
|   |
|   |-- hooks/
|   |   |-- useMousePosition.js
|   |   |-- useIntersectionObserver.js
|   |
|   |-- data/
|   |   |-- projects.js
|   |   |-- skills.js
|   |
|   |-- styles/
|   |   |-- animations.css
|   |
|   |-- App.jsx
|   |-- main.jsx
|   |-- index.css
|
|-- index.html
|-- package.json
|-- vite.config.js
|
|-- rules.md
|-- design.md
|-- architecture.md
|-- decisions.md
|-- memory.md

Note: This is a proposed structure. Create files only when they are required by the approved implementation.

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