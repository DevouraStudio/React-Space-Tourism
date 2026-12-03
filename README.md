# React Space Tourism

A Responsive, Multi-Page Space Tourism Website Built With React. Explore Destinations, Meet The Crew, And Discover The Technology Behind Each Journey Through An Interactive Interface Inspired By The Frontend Mentor Space Tourism Challenge.

## Table Of Contents

- [Overview](#overview)
  - [The Challenge](#the-challenge)
  - [Features](#features)
  - [Screenshots](#screenshots)
  - [Links](#links)
- [Our Process](#our-process)
  - [Built With](#built-with)
  - [What We Learned](#what-we-learned)
  - [Continued Development](#continued-development)
  - [Useful Resources](#useful-resources)
  - [AI Collaboration](#ai-collaboration)
- [Getting Started](#getting-started)
- [Project Team](#project-team)
- [Acknowledgments](#acknowledgments)

## Overview

### The Challenge

The goal was to build a responsive, multi-page space tourism website based on the [Frontend Mentor Space Tourism Challenge](https://www.frontendmentor.io/challenges/space-tourism-multipage-website-gRWj1URZ3).

The interface presents information about space travel through four main sections:

- Home — An introduction to the space tourism experience.
- Destinations — Explore the available destinations and their details.
- Crew — Discover the members of the mission crew.
- Technology — Learn about the technology used for space travel.

The project focuses on responsive layouts, interactive navigation, URL-driven page content, and reusable React components.

### Features

- Four distinct pages: Home, Destinations, Crew, And Technology.
- Responsive layouts for mobile, tablet, and desktop screens.
- Client-side navigation with React Router.
- URL search parameters to represent the currently selected destination, crew member, or technology.
- Route loaders and query validation to handle page data and URL state.
- Reusable components for shared interface elements.
- Responsive navigation with an overlay menu.
- Image loading utilities that resolve assets dynamically.
- Interactive selection controls for browsing page content.
- Visual transitions and interface details designed to create a cohesive experience.


### Screenshots

#### Desktop

| Home | Destinations |
|:---:|:---:|
| ![Desktop Home](./screenshots/desktop/home.png) | ![Desktop Destinations](./screenshots/desktop/destination.png) |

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

- **Repository:** [React Space Tourism](https://github.com/DevouraStudio/React-Space-Tourism)
- **Challenge:** [Frontend Mentor — Space Tourism Website](https://www.frontendmentor.io/challenges/space-tourism-multipage-website-gRWj1URZ3)
- **Live Site:** Not Currently Listed

## Our Process

### Built With

- Semantic HTML5
- CSS
- JavaScript (ES Modules)
- [React 19](https://react.dev/) — Component-based user interface development.
- [React Router 8](https://reactrouter.com/) — Client-side routing, route loaders, and URL search parameters.
- [Tailwind CSS 4](https://tailwindcss.com/) — Utility-first styling and responsive layouts.
- [Vite 8](https://vite.dev/) — Development server and production build tooling.
- [Million.js](https://million.dev/) — React performance tooling.
- Responsive Design — Layouts adapted to different screen sizes.

### What We Learned

Developing this project strengthened the team's understanding of building and organizing a multi-page React application.

Key concepts explored during development include:

- **Routing And URL State:** Using React Router to organize pages, navigate between them, and keep selected content reflected in URL search parameters.
- **Route Loaders:** Preparing route data before rendering page content.
- **Query Validation:** Validating URL parameters and handling invalid or missing values consistently.
- **Reusable Components:** Separating shared interface elements into components with clear responsibilities.
- **Dynamic Asset Loading:** Using Vite's `import.meta.glob()` to discover image assets and resolve them dynamically.
- **Responsive Images:** Using image sources suited to different screen sizes.
- **React Hooks And Refs:** Managing component state, DOM references, and imperative interactions.
- **Dialog And Modal Interactions:** Working with the native HTML dialog element, React refs, and portals.
- **Tailwind CSS:** Building responsive layouts and more precise interactive styling with utility classes.

A particularly important aspect of the project was using URL search parameters to represent selected content. This makes navigation more predictable and keeps the interface state connected to the current route.

### Continued Development

Potential areas for future improvement include:

- Refining page transitions and interaction animations.
- Improving accessibility and keyboard navigation.
- Further optimizing image loading and overall performance.
- Expanding error handling for invalid routes and query parameters.
- Improving component architecture and maintainability.

### Useful Resources

- [React Documentation](https://react.dev/learn) — A reference for React components, hooks, and application architecture.
- [React Router Documentation](https://reactrouter.com/start/library/installation) — Helpful for understanding routing, loaders, and search parameters.
- [Tailwind CSS Documentation](https://tailwindcss.com/docs) — Reference for responsive styling and utility classes.
- [Vite Documentation](https://vite.dev/guide/) — Useful for asset handling, development, and production builds.
- [Frontend Mentor](https://www.frontendmentor.io/) — The challenge source and design reference for this project.

### AI Collaboration

The team used AI models such as **ChatGPT** and **Claude** as supporting tools throughout development.

They assisted with:

- Investigating errors and debugging unexpected behavior.
- Understanding React, JavaScript, and browser API concepts.
- Exploring alternative implementation approaches.
- Reviewing code and discussing possible improvements.
- Breaking down unfamiliar technical concepts into manageable explanations.

These tools supported the team's research and problem-solving process. The team remained responsible for implementation, testing, and final technical decisions.

## Getting Started

### Prerequisites

Make sure you have the following installed:

- [Node.js](https://nodejs.org/)
- npm (included with Node.js)
- Git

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
- **Frontend Mentor** - [@DevouraStudio](https://www.frontendmentor.io/profile/DevouraStudio)
- **CodeSandBox** - [@DevouraStudio](https://codesandbox.io/u/DevouraStudio)
- **Codepen** - [@DevouraStudio](https://www.codepen.io/DevouraStudio)
- **X** - [@DevouraStudio](https://x.com/devourastudio?s=21)

## Acknowledgments

- [Frontend Mentor](https://www.frontendmentor.io/) for providing the original challenge and design.
- The React, React Router, Tailwind CSS, and Vite communities for their documentation and learning resources.