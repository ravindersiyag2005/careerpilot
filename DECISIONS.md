# Architecture Decisions

### 1. Why this approach over the obvious alternative?

For this challenge, I chose a pure **Vanilla HTML/CSS/JavaScript** approach instead of using a popular frontend framework like React or Vue, or a utility-CSS library like Tailwind.

The primary reason is that this assignment is a static marketing landing page. React is exceptional for state-heavy, highly interactive web applications, but it introduces unnecessary overhead, build steps, and bundle size for a static page. By sticking to Vanilla HTML/CSS/JS, the implementation is significantly faster, completely transparent, and easier to maintain. It also allowed me to focus deeply on visual polish, CSS architecture (using CSS custom properties for a robust design system), and zero-dependency craftsmanship (such as using pure CSS for icons and brand marks).

### 2. One trade-off made under the time limit

**Trade-off: Static dashboard mockup vs. fully interactive product preview**

Given the time limit, I prioritized a polished and realistic dashboard mockup with one purposeful micro-interaction: the placement-readiness score and skill bars animate when the dashboard enters the viewport.

With more time, I would make the dashboard tabs interactive so users could switch between different Practice and Analytics views. This would make the product preview more interactive while keeping the same overall design.

I also deliberately avoided adding a sign-in flow, testimonials, user statistics, or company logos because the product is a concept and I didn't want to imply functionality or traction that doesn't exist. The main CTA therefore acts as a landing-page prototype rather than pretending that a complete signup flow is available.

### 3. AI usage

I used AI as a development and review assistant during the project, mainly for brainstorming, implementation suggestions, and code review.

AI assistance was used during the initial structure and parts of the animation logic. I reviewed, adapted, and tested the suggestions rather than using them as-is.

I personally made and verified the key implementation decisions, including the Vanilla HTML/CSS/JavaScript approach, responsive behavior at 390px and 1440px, dashboard layout, visual system, CSS-based icons, mobile navigation, reduced-motion support, and the final micro-interaction. I also tested the page across the required breakpoints and iterated on the UI based on the actual rendered result.
