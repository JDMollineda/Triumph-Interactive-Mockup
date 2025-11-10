# Interactive Mockup Project

A responsive and interactive web mockup showcasing modern UI design with animated transitions, using Bootstrap, CSS animations, and JavaScript libraries.

## Features

- Responsive design using Bootstrap 5
- Interactive animations using GSAP and Animate.css
- Image slider using Swiper.js
- Smooth scroll navigation
- Animated hover effects
- Contact form with validation
- Mobile-first approach

# Triumph Interactive Mockup

Status: Work-in-progress — mockup implemented and refined (16 hours invested)

## Short summary

This repository is a responsive interactive mockup built with HTML, CSS, JavaScript and Bootstrap. As a self-taught freelance developer, I designed a modern UI using the Bootstrap grid and utility classes, added custom CSS for visual polish, implemented a Swiper carousel for the programs, and applied animations and visual refinements. The focus was on producing a clean, responsive, and accessible-first mockup while keeping the code easy to iterate on.

## Time invested

Total: 16 hours (design, implementation, debugging, and CSS tuning)

## Requirements checklist

- Use Bootstrap framework — ✅ (Bootstrap CSS & JS included)
- Build layout with Bootstrap grid & utilities — ✅
- Use semantic HTML5 tags — ✅
- Custom styling via CSS while leveraging Bootstrap — ✅ (`css/styles.css`)
- Animate transitions / hover effects — ✅ (CSS transitions + Animate.css/GSAP available)
- Integrate a slider library — ✅ (Swiper linked; slider markup present)
- Full responsiveness — ✅ (layouts use Bootstrap breakpoints + custom media-aware CSS)

## How you can preview locally

No build step required. Open `index.html` in any modern browser. Recommended flow for quick preview on Windows:

1. Open the project folder in VS Code.
2. Right-click `index.html` and choose "Open with Live Server" (if you have the extension) or simply double-click the file in Explorer to open in your default browser.

## Notes on current status and small issues

- Layout is responsive and most interactive behaviors are present, but a few items remain as follow-ups.
- The images used are placeholders; consider replacing them with production assets.
- Accessibility: basic ARIA attributes are present on navigation and key elements, but a formal audit is recommended.

## Planned improvements (next steps)

These are low-risk, high-value features I'd implement next:

1. "Plan a Visit" scheduling UI
	- Add a lightweight scheduling widget or modal connected to a small form.
	- Optionally wire it to a mock backend or Google Calendar embed to demonstrate scheduling interaction.

2. Simple login / create account modal (client-side)
	- Provide a modal to create an account or log in using browser `localStorage` for temporary persistence.
	- This would allow the "Create Account" anchor to be functional and demonstrate state persistence.

3. Replace placeholder images & optimize assets
	- Swap in final imagery and run an image optimization pass.

4. Accessibility & testing
	- Run axe or Lighthouse audits, fix any flagged contrast or semantic issues.
	- Add minimal unit/visual tests for critical UI states (e.g., nav open/close, slider behavior).

5. Deployment
	- Simple static deploy (GitHub Pages / Netlify / Vercel) for client previews.

## Notes for reviewers / maintainers

- CSS edits are additive and targeted. I intentionally used utility classes from Bootstrap where convenient and kept custom rules scoped to component classes to avoid global regressions.
