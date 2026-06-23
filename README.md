# Misael Reynoso — Software Engineer Portfolio

Personal developer portfolio showcasing software engineering projects, professional experience, and technical capabilities. Built with a modern, high-performance web stack featuring custom canvas simulations and smooth scroll-driven interactive animations.

---

## Overview

This portfolio is designed to present my profile to engineering teams and recruiters. It highlights my core skills in web engineering, full-stack systems integration (React/TypeScript + Laravel), and process automation. The interface is engineered with a mobile-first, content-focused approach, ensuring a premium user experience across all devices.

## 🛠️ Tech Stack

* **Frontend Framework**: [Next.js](https://nextjs.org/) (App Router & Turbopack compiler)
* **Programming Languages**: [TypeScript](https://www.typescript.org/), [JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
* **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) (modern CSS-first architecture)
* **Animations**: [Framer Motion](https://www.framer.com/motion/) (smooth spring physics & scroll-driven viewport transitions)
* **Asset Loading**: Next.js Image Optimization (`next/image`)
* **Icons**: Inline SVG icons optimized for accessibility and styling

---

## Key Features & UX/UI Highlights

* **Capsule Navigation Menu**: A floating, dynamic, capsule-style navbar centered at the top of the viewport. It initializes in a collapsed state, slides down smoothly on mount, and expands into a clean navigation list upon interaction.
* **Animated Profile Orbs**: Avatar components set inside an animated backdrop. Uses a client-side `<canvas>` element (`LiquidCanvasBg.tsx`) to procedurally draw flowing organic fluid blobs, overlaid with a brand-accented ring.
* **Interactive Timeline**: A responsive vertical work experience timeline with:
  - Scroll-triggered, spring-based entry animations for each card.
  - Custom timeline marker nodes that emit a looping, smooth expanding concentric halo wave (*sonar pulse*), utilizing seamless fade-in/fade-out keyframes (`opacity: [0, 0.5, 0]`) to prevent visual popping.
  - Interactive "Download CV" actions.
* **Responsive Card Grids**: A normalized, 3-column projects section showcasing real-world systems (e.g., IoT RFID inventory managers, ERP portals, institutional platforms) with strict height synchronization and flex-anchored action triggers.
* **Strict Grid Alignment**: Normalized layout widths (`max-w-6xl mx-auto px-6`) across all page sections, aligning titles and card margins to a unified vertical axis for a professional, distraction-free reading flow.
* **Security & Asset Protection**: Custom CSS pointer-locks (`pointer-events-none select-none`) and draggable attributes (`draggable="false"`) applied on media assets to secure imagery against accidental drags or selection.

---

## Project Structure

```text
├── public/                # Static assets (optimized graphics, project covers, PDF CV)
└── src/
    └── app/
        ├── components/    # Reusable UI components
        │   ├── AboutMe.tsx           # About Me details & profile orb
        │   ├── Hero.tsx              # Identity presentation, socials & main orb
        │   ├── LiquidCanvasBg.tsx    # Procedural canvas blob rendering
        │   ├── Navbar.tsx            # Floating interactive capsule menu
        │   ├── Projects.tsx          # 8-card responsive project grid
        │   └── WorkExperience.tsx    # Timeline timeline entries & CV button
        ├── layout.tsx     # Global page template & smooth scroll configurations
        └── page.tsx       # Main page shell orchestrating sections
```

---

## Installation & Development

### Prerequisites

* **Node.js**: `v20.x` or higher
* **npm**: `v10.x` or higher

### Steps to Run Locally

1. **Clone the Repository**:
   ```bash
   git clone https://github.com/HatCodeDev/portfolio.git
   cd portfolio
   ```

2. **Install Dependencies**:
   ```bash
   npm install
   ```

3. **Start the Development Server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

4. **Verify Production Build**:
   To validate TypeScript types, component compilation, and server-side rendering routes, execute:
   ```bash
   npm run build
   ```

---

## Best Practices & Standards

* **Accessibility (a11y)**: Built using semantic HTML5 tags (`<section>`, `<article>`, `<nav>`), keyboard navigation accessibility (`focus-visible` outlines), and descriptive `aria-label` tags for interactive elements.
* **Performance**: Optimized load paths utilizing Next.js static pre-rendering, automatic font loading, and high-performance WebGL/2D Canvas loops decoupled from main thread frame budget.
* **Code Quality**: Rigorous TypeScript interface typings and custom variant definitions to prevent hydration mismatches and layout shifts (CLS).
