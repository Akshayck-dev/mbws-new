---
name: ultra-premium-saas-frontend
description: Professional frontend development skillset and project structure for building ultra-premium, high-performance SaaS websites with advanced motion and production-level polish.
---

# Ultra-Premium SaaS Frontend Standard

This document defines the core architecture, design system, and coding standards for building world-class SaaS products that match the motion and aesthetic DNA of companies like Stripe, Framer, and Linear.

## 1. Technical Stack Standard

- **Framework**: [Next.js](https://nextjs.org/) (Preferred for SEO & Performance) or Vite + React.
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) (Standardized, zero-runtime CSS).
- **Animation Engine**:
    - [GSAP](https://gsap.com/) + [ScrollTrigger](https://gsap.com/docs/v3/Plugins/ScrollTrigger/) (Complex timelines, physics, and scroll-linked motion).
    - [Framer Motion](https://www.framer.com/motion/) (Micro-interactions, layout transitions, and simple UI hooks).
- **Smooth Scrolling**: [Lenis](https://lenis.darkroom.engineering/) (High-performance inertial scrolling).
- **Icons**: [Lucide React](https://lucide.dev/) (Clean, modern, and customizable).
- **Component Primitives**: [Shadcn UI](https://ui.shadcn.com/) or high-quality custom glassmorphism primitives.

## 2. Professional Project Structure

A consistent structure ensures scalability and rapid onboarding for new features.

```text
/src
  /assets        → Static assets (Optimized SVGs, Images, Lottie files)
  /components    → Reusable UI primitives (Buttons, Inputs, Cards)
  /features      → Domain-specific features (Auth, Dashboard, Billing)
  /hooks         → Custom logic hooks (useLenis, useGSAP, useMagnetic)
  /layouts       → Page wrappers (Navbar, Footer, Modal providers)
  /sections      → Individual page sections (Hero, Marquee, Pricing)
  /store         → State management (Zustand / Redux Toolkit)
  /styles        → Global CSS, Tailwind base/theme, variables
  /utils         → Helper functions (Formatting, Math, GSAP helpers)
  /tests         → Component and interaction unit tests (Vitest)
```

## 3. Coding Standards & Principles

- **Component Architecture**: 
  - Functional components exclusively.
  - Strict logic-to-hook separation (extract complex interaction logic into custom hooks).
  - Use `clsx` and `tailwind-merge` for dynamic, clean class handling.
- **Naming**: 
  - PascalCase for components.
  - camelCase for functions, variables, and hooks.
  - Kebab-case for CSS classes and filenames.
- **Modularity**: Avoid "Mega-Components". If it exceeds 150 lines, it's time to decompose.

## 4. UI/UX Design System (The "Premium" Foundation)

- **8px Grid System**: All margins, paddings, and gaps must follow multiples of 8.
- **Color Mastery**: 
  - Deep levels of black/zinc (#000, #09090b).
  - Subtle primary/secondary gradients (Indigo/Cyan/Purple).
  - Avoid 100% white for body text; use #fafafa or #a1a1aa for hierarchy.
- **Depth & Dimension**: 
  - **Glassmorphism**: 1px translucent borders + background blurs (10px–20px).
  - **Shadows**: Soft, layered box-shadows (elevation levels: 0, 8, 24, 64).
  - **Ambient Glow**: Dynamic radial gradients for background environmental effects.
- **Typography**: 
  - Heading: **Outfit** or **Inter** (Bold/Black weight).
  - Body: **Inter** (Medium/Regular weight).
  - Hierarchy: Use `text-gradient` for major headlines.

## 5. Animation Guidelines (Motion DNA)

- **Easing Priority**:
  - `power4.out`: For entrances and reveals.
  - `expo.out`: For fast, high-weight interactions.
  - Avoid `linear` unless for seamless loops (marquees).
- **Micro-Interactions**: 
  - **Magnetic Pull**: Smooth pull toward interactive elements (GSAP).
  - **Scale Hover**: 1.05x scale + elevation increase on lift.
  - **Dynamic Cursor**: Trailing cursor with mix-blend-mode for feedback.
- **Scroll Sync**: Always sync Lenis with `ScrollTrigger.update()` for jitter-free motion.

## 6. Performance & Optimization

- **Runtime**: Target 60fps interaction speed. 
- **Animation Choice**: Only animate `transform` and `opacity`. Avoid animating layout-triggering properties (`width`, `height`, `top`).
- **Resource Management**: Lazy-load high-poly components and off-screen assets.
- **Accessibility (a11y)**: Use semantic HTML and maintain AA contrast ratios.

## 7. Scaling and Maintenance

- **Version Control**: Atomic commits, descriptive branch names, and clean history.
- **Testing Strategy**: 
  - **Vitest**: Unit testing for logic/utils.
  - **Storybook**: (Optional) For developing components in isolation.
  - **Playwright**: For E2E interaction smoke tests.

---
**Established March 2026 - PotionClone Standard Rev. 1.0**
