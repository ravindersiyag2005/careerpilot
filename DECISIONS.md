# Architecture Decisions

### 1. Why this approach over the obvious alternative?

For this challenge, I chose a pure **Vanilla HTML/CSS/JavaScript** approach instead of using a popular frontend framework like React or Vue, or a utility-CSS library like Tailwind.

The primary reason is that this assignment is a static marketing landing page. React is exceptional for state-heavy, highly interactive web applications, but it introduces unnecessary overhead, build steps, and bundle size for a static page. By sticking to Vanilla HTML/CSS/JS, the implementation is significantly faster, completely transparent, and easier to maintain. It also allowed me to focus deeply on visual polish, CSS architecture (using CSS custom properties for a robust design system), and zero-dependency craftsmanship (such as using pure CSS for icons and brand marks).

### 2. One trade-off made under the time limit

**Trade-off: Static Dashboard Mockup vs. Interactive Component**
Under the time limit, I prioritized a highly polished, visually realistic static dashboard mockup with a single, purposeful micro-interaction (the readiness score animating on scroll). 

If I had a real week, I would have built the dashboard preview as a fully interactive component. Users could click the "Practice" or "Analytics" tabs to see different states of the UI, or hover over the skill progress bars to see detailed tooltips. This would have made the "Show the actual product" requirement even stronger by letting users 'feel' the product rather than just looking at a static snapshot. 

*(Note: To strictly adhere to the assignment's rule regarding honesty and avoiding fake features, we actively chose to omit a "Sign in" button and remove the placeholder "Privacy" link from the footer. Furthermore, the final "Start Preparing" CTA is designed as a visual prototype that links to the bottom of the page (`#start`) rather than deceiving the user with a fake signup flow.)*

### 3. AI usage

I utilized AI assistance during this project as a pair-programming partner.
*   **What AI generated:** The boilerplate HTML structure, the initial CSS variable definitions, and the mathematical easing function for the JavaScript counter animation.
*   **What was manually verified & changed:** I manually verified all responsive breakpoints, tweaking padding, font sizes, and container flex/grid layouts to ensure strict compliance with the 390px and 1440px requirements without horizontal scrolling. The design decisions—such as the specific color palette, crafting CSS-only feature icons, removal of the sign-in link for honesty, and adding `prefers-reduced-motion` support—were personally curated to achieve the requested "Minimal Premium SaaS aesthetic" and adhere strictly to the assignment's philosophy.
