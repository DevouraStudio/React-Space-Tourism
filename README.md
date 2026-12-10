
# React Space Tourism

A Responsive, Multi-Page Space Tourism Website Built With React. Explore Destinations, Meet The Crew, And Discover The Technology Behind Each Journey Through An Interactive Interface Inspired By The Frontend Mentor Space Tourism Challenge.

## Table of Contents

- [Overview](#overview)
  - [The Challenge](#the-challenge)
  - [Features](#features)
  - [Screenshots](#screenshots)
  - [Links](#links)
- [Our Process](#our-process)
  - [Built With](#built-with)
  - [Key Technical Implementations](#key-technical-implementations)
  - [What We Learned](#what-we-learned)
  - [Continued Development](#continued-development)
  - [Useful Resources](#useful-resources)
  - [AI Collaboration](#ai-collaboration)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Available Scripts](#available-scripts)
- [Project Team](#project-team)
- [Acknowledgments](#acknowledgments)

## Overview

### The Challenge

The goal was to build a responsive, multi-page space tourism website based on the [Frontend Mentor Space Tourism Challenge](https://www.frontendmentor.io/challenges/space-tourism-multipage-website-gRWj1URZ3).

The website presents information about space travel through four main sections:

- **Home:** An introduction to the space tourism experience.
- **Destinations:** Explore available destinations and their details.
- **Crew:** Discover the members of the mission crew.
- **Technology:** Learn about the technology used for space travel.

Our implementation focuses on responsive design, efficient navigation, URL-driven application state, reusable components, accessibility, and maintainable application architecture.

### Features

- **Multi-Page Experience:** Four distinct sections covering Home, Destinations, Crew, and Technology.
- **Responsive Design:** Layouts adapted for mobile, tablet, and desktop screens.
- **Client-Side Routing:** Navigation managed through React Router.
- **URL-Driven State:** Search parameters represent selected destinations, crew members, and technologies.
- **Route Loaders:** Data preparation and query validation before rendering page content.
- **Lazy Loading:** Route components and their dependencies are loaded on demand.
- **Error Handling:** Centralized route-level error handling with a dedicated error page.
- **Reusable Components:** Shared interface elements and utilities with clearly defined responsibilities.
- **Interactive Navigation:** Responsive navigation with an overlay menu.
- **Dynamic Asset Loading:** Image assets discovered and resolved through Vite's asset handling capabilities.
- **Responsive Images:** Different image sources delivered according to viewport dimensions.
- **Page Transitions:** Reusable CSS-based animations for a more cohesive navigation experience.
- **SEO Metadata:** Page-specific document titles and meta descriptions.
- **Performance Monitoring:** Vercel Analytics and Speed Insights integration.

### Screenshots

#### Desktop

| Home | Destination |
|:---:|:---:|
| ![Desktop Home](./screenshots/desktop/home.png) | ![Desktop Destination](./screenshots/desktop/destination.png) |

| Crew | Technology |
|:---:|:---:|
| ![Desktop Crew](./screenshots/desktop/crew.png) | ![Desktop Technology](./screenshots/desktop/technology.png) |

#### Tablet

![Tablet Home](./screenshots/tablet/home.png)

#### Mobile

| Home | Navigation |
|:---:|:---:|
| ![Mobile Home](./screenshots/mobile/home.png) | ![Mobile Navigation](./screenshots/mobile/navigation.png) |

### Links

- **Live Demo:** [React Space Tourism](https://react-space-tourism-phi.vercel.app/)
- **Repository:** [React Space Tourism](https://github.com/DevouraStudio/React-Space-Tourism)
- **Challenge:** [Frontend Mentor — Space Tourism Website](https://www.frontendmentor.io/challenges/space-tourism-multipage-website-gRWj1URZ3)

## Our Process

### Built With

- **HTML5:** Semantic markup.
- **CSS:** Custom styling, animations, and responsive layouts.
- **JavaScript (ES Modules):** Application logic and modern JavaScript features.
- **[React 19](https://react.dev/):** Component-based user interface development.
- **[React Router 8](https://reactrouter.com/):** Client-side routing, lazy route modules, loaders, and URL search parameters.
- **[Tailwind CSS 4](https://tailwindcss.com/):** Utility-first styling and responsive design.
- **[Vite 8](https://vite.dev/):** Development server, asset handling, and production builds.
- **[Million.js](https://million.dev/):** React performance optimization tooling.
- **[Vercel Analytics](https://vercel.com/docs/analytics):** Website usage analytics.
- **[Vercel Speed Insights](https://vercel.com/docs/speed-insights):** Real-world performance monitoring.
- **[ESLint](https://eslint.org/):** Code quality and static analysis.

### Key Technical Implementations

- **Lazy Route Loading:** Using React Router's `lazy` route property and dynamic imports to load page components only when needed.
- **Route Loaders:** Preparing route data before rendering and managing URL-dependent content.
- **Query Validation:** Validating search parameters and providing consistent handling for missing or invalid values.
- **Dynamic Asset Resolution:** Using Vite's `import.meta.glob()` to discover and resolve image assets dynamically.
- **Responsive Image Sources:** Delivering appropriate image assets according to viewport dimensions.
- **Dialog Management:** Implementing native HTML dialogs with React refs, portals, and imperative DOM methods.
- **Page Transitions:** Creating reusable transition components with CSS animations.
- **SEO Metadata:** Managing page-specific titles and descriptions to provide meaningful document metadata across the application.
- **Performance Monitoring:** Integrating Vercel Analytics and Speed Insights to monitor website usage and performance.

### What We Learned

Developing this project strengthened our understanding of modern React application architecture and the interaction between routing, component rendering, browser APIs, and application state.

Key concepts explored during development include:

- **React Architecture:** Organizing a multi-page application with reusable components and clearly separated responsibilities.
- **React Router:** Managing nested routes, navigation, route modules, and URL search parameters.
- **Code Splitting:** Using dynamic imports and lazy route loading to reduce initial JavaScript loading requirements.
- **Data Loading:** Understanding route loaders and preparing data before rendering route components.
- **URL State Management:** Keeping selected content synchronized with search parameters.
- **React Hooks and Refs:** Managing component state, DOM references, and imperative interactions.
- **Browser APIs:** Working with native HTML dialogs and other browser capabilities.
- **Dynamic Imports:** Understanding Vite's asset discovery and dynamic module loading.
- **Responsive Design:** Building layouts and image sources that adapt to different viewport dimensions.
- **SEO:** Managing document metadata for individual application routes.
- **Performance Optimization:** Exploring code splitting, asset loading strategies, and performance monitoring.

One of the most important architectural decisions was representing selected content through URL search parameters. This keeps navigation predictable, makes application state shareable, and provides a consistent approach to managing interactive page content.

### Continued Development

Although the application implements its core functionality and responsive layouts, there are three areas we would like to explore further to improve its overall quality.

- **Accessibility and Keyboard Navigation:** We would like to conduct more comprehensive accessibility testing, particularly around interactive components such as the overlay navigation and native dialog elements. This includes evaluating keyboard interaction patterns, focus management, screen reader announcements, semantic HTML, and appropriate ARIA attributes. Our goal is to ensure that every interactive feature remains understandable and usable without relying exclusively on a mouse or visual feedback.

- **Cross-Browser Compatibility and Responsive Testing:** Building responsive layouts is only part of delivering a consistent user experience. We would like to expand testing across different browsers, devices, viewport dimensions, and input methods to identify potential inconsistencies. Particular attention will be given to responsive image selection, navigation behavior, CSS animations, and native browser features such as HTML dialogs.

- **Performance Analysis and Optimization:** Although the application already uses lazy route loading, responsive image sources, and performance monitoring tools, we would like to investigate its real-world performance more deeply. This includes evaluating Core Web Vitals, analyzing resource loading behavior, identifying unnecessary JavaScript and CSS, and examining image delivery strategies. The objective is to make informed optimization decisions based on measurable performance rather than introducing optimizations without a clear benefit.

### Useful Resources

- [React Documentation](https://react.dev/learn) — React components, hooks, and application architecture.
- [React Router Documentation](https://reactrouter.com/start/library/installation) — Routing, loaders, and search parameters.
- [Tailwind CSS Documentation](https://tailwindcss.com/docs) — Utility-first styling and responsive design.
- [Vite Documentation](https://vite.dev/guide/) — Development, asset handling, and production builds.
- [Million.js Documentation](https://million.dev/docs) — React performance tooling.
- [Frontend Mentor](https://www.frontendmentor.io/) — Original challenge and design reference.

### AI Collaboration

Throughout development, we used AI models such as **ChatGPT** and **Claude** as supporting tools.

They assisted with:

- Investigating errors and debugging unexpected behavior.
- Understanding React, JavaScript, and browser API concepts.
- Exploring alternative implementation approaches.
- Reviewing code and discussing potential improvements.
- Breaking down unfamiliar technical concepts into manageable explanations.

AI tools supported our research and problem-solving process. We remained responsible for implementation, testing, code quality, and final technical decisions.

## Getting Started

### Prerequisites

Make sure you have the following installed:

- [Node.js](https://nodejs.org/)
- npm (included with Node.js)
- [Git](https://git-scm.com/)

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/DevouraStudio/React-Space-Tourism.git
   ```

2. Navigate to the project directory:

   ```bash
   cd React-Space-Tourism
   ```

3. Install the dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL provided by Vite in your browser.

### Available Scripts

| Command | Description |
|:---|:---|
| `npm run dev` | Starts the Vite development server. |
| `npm run build` | Builds the application for production. |
| `npm run preview` | Previews the production build locally. |
| `npm run lint` | Runs ESLint to check the project. |

## Project Team

- **Website:** [Devoura Studio](https://devoura.ir)
- **GitHub Organization:** [Devoura Studio](https://github.com/DevouraStudio)
- **Frontend Mentor:** [@DevouraStudio](https://www.frontendmentor.io/profile/DevouraStudio)
- **CodeSandbox:** [@DevouraStudio](https://codesandbox.io/u/DevouraStudio)
- **CodePen:** [@DevouraStudio](https://www.codepen.io/DevouraStudio)
- **X:** [@DevouraStudio](https://x.com/devourastudio)

## Acknowledgments

- [Frontend Mentor](https://www.frontendmentor.io/) for providing the original challenge and design.
- The React, React Router, Tailwind CSS, Vite, and Million.js communities for their documentation and learning resources.

---

**Developed By [Devoura Studio](https://devoura.ir)**