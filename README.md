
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

- **Home:** An Introduction To The Space Tourism Experience.
- **Destinations:** Explore Available Destinations And Their Details.
- **Crew:** Discover The Members Of The Mission Crew.
- **Technology:** Learn About The Technology Used For Space Travel.

The project focuses on responsive layouts, interactive navigation, URL-driven page content, and reusable React components.

### Features

- Four Distinct Pages: Home, Destinations, Crew, And Technology.
- Responsive Layouts For Mobile, Tablet, And Desktop Screens.
- Client-Side Navigation With React Router.
- URL Search Parameters To Represent The Currently Selected Destination, Crew Member, Or Technology.
- Route Loaders And Query Validation For Managing Page Data And URL State.
- Reusable Components For Shared Interface Elements.
- Responsive Navigation With An Overlay Menu.
- Dynamic Image Loading Utilities Using Vite's Asset Handling Capabilities.
- Interactive Selection Controls For Browsing Page Content.
- Reusable Page Transition Components With CSS-Based Animations.
- Responsive Background Images And Visual Effects.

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
- **Live site:** [React Space Tourism](https://react-space-tourism-phi.vercel.app/)
## Our Process

### Built With

- Semantic HTML5
- CSS
- JavaScript (ES Modules)
- [React 19](https://react.dev/) — Component-Based User Interface Development.
- [React Router 8](https://reactrouter.com/) — Client-Side Routing, Route Loaders, And URL Search Parameters.
- [Tailwind CSS 4](https://tailwindcss.com/) — Utility-First Styling And Responsive Layouts.
- [Vite 8](https://vite.dev/) — Development Server And Production Build Tooling.
- [Million.js](https://million.dev/) — React Performance Tooling.
- Responsive Design — Layouts Adapted To Different Screen Sizes.

### What We Learned

Developing This Project Strengthened The Team's Understanding Of Building And Organizing A Multi-Page React Application.

Key Concepts Explored During Development Include:

- **Routing And URL State:** Using React Router To Organize Pages, Navigate Between Them, And Keep Selected Content Reflected In URL Search Parameters.
- **Route Loaders:** Preparing Route Data Before Rendering Page Content.
- **Query Validation:** Validating URL Parameters And Handling Invalid Or Missing Values Consistently.
- **Reusable Components:** Separating Shared Interface Elements Into Components With Clear Responsibilities.
- **Dynamic Asset Loading:** Using Vite's `import.meta.glob()` To Discover Image Assets And Resolve Them Dynamically.
- **Responsive Images:** Using Image Sources Suited To Different Screen Sizes.
- **React Hooks And Refs:** Managing Component State, DOM References, And Imperative Interactions.
- **Dialog And Modal Interactions:** Working With The Native HTML Dialog Element, React Refs, And Portals.
- **CSS Animations And Page Transitions:** Implementing Reusable Page Transition Components And CSS-Based Animation Effects.
- **Tailwind CSS:** Building Responsive Layouts And Precise Interactive Styling With Utility Classes.

A Particularly Important Aspect Of The Project Was Using URL Search Parameters To Represent Selected Content. This Makes Navigation More Predictable And Keeps The Interface State Connected To The Current Route.

### Continued Development

Potential Areas For Future Improvement Include:

- Further Refining Page Transition Animations And Interaction Timing.
- Improving Accessibility And Keyboard Navigation.
- Expanding Responsive Screenshot Coverage Across All Pages And Screen Sizes.
- Further Optimizing Image Loading And Overall Performance.
- Expanding Error Handling For Invalid Routes And Query Parameters.
- Improving Component Architecture And Maintainability.

### Useful Resources

- [React Documentation](https://react.dev/learn) — A Reference For React Components, Hooks, And Application Architecture.
- [React Router Documentation](https://reactrouter.com/start/library/installation) — Helpful For Understanding Routing, Loaders, And Search Parameters.
- [Tailwind CSS Documentation](https://tailwindcss.com/docs) — Reference For Responsive Styling And Utility Classes.
- [Vite Documentation](https://vite.dev/guide/) — Useful For Asset Handling, Development, And Production Builds.
- [Frontend Mentor](https://www.frontendmentor.io/) — The Challenge Source And Design Reference For This Project.

### AI Collaboration

The Team Used AI Models Such As **ChatGPT** And **Claude** As Supporting Tools Throughout Development.

They Assisted With:

- Investigating Errors And Debugging Unexpected Behavior.
- Understanding React, JavaScript, And Browser API Concepts.
- Exploring Alternative Implementation Approaches.
- Reviewing Code And Discussing Possible Improvements.
- Breaking Down Unfamiliar Technical Concepts Into Manageable Explanations.

These Tools Supported The Team's Research And Problem-Solving Process. The Team Remained Responsible For Implementation, Testing, And Final Technical Decisions.

## Getting Started

### Prerequisites

Make Sure You Have The Following Installed:

- [Node.js](https://nodejs.org/)
- npm (Included With Node.js)
- Git

### Installation

1. Clone The Repository:

   ```bash
   git clone https://github.com/DevouraStudio/React-Space-Tourism.git
   ```

2. Navigate To The Project Directory:

   ```bash
   cd React-Space-Tourism
   ```

3. Install The Dependencies:

   ```bash
   npm install
   ```

4. Start The Development Server:

   ```bash
   npm run dev
   ```

5. Open The Local URL Provided By Vite In Your Browser.

### Available Scripts

| Command | Description |
|:---|:---|
| `npm run dev` | Starts The Vite Development Server. |
| `npm run build` | Builds The Application For Production. |
| `npm run preview` | Previews The Production Build Locally. |
| `npm run lint` | Runs ESLint To Check The Project. |

## Project Team

- **Website:** [Devoura Studio](https://devoura.ir)
- **GitHub Organization:** [Devoura Studio](https://github.com/DevouraStudio)
- **Frontend Mentor:** [@DevouraStudio](https://www.frontendmentor.io/profile/DevouraStudio)
- **CodeSandbox:** [@DevouraStudio](https://codesandbox.io/u/DevouraStudio)
- **CodePen:** [@DevouraStudio](https://www.codepen.io/DevouraStudio)
- **X:** [@DevouraStudio](https://x.com/devourastudio?s=21)

## Acknowledgments

- [Frontend Mentor](https://www.frontendmentor.io/) For Providing The Original Challenge And Design.
- The React, React Router, Tailwind CSS, And Vite Communities For Their Documentation And Learning Resources.