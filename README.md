# Aureon Studio

> A premium multi-page website with glassmorphism UI, dark aesthetics, and advanced animations — built with pure HTML, CSS, and JavaScript.

---

## Overview

Aureon Studio is a fully responsive, four-page digital studio website. It uses a dark glassmorphism design language with neon accents, smooth scroll animations, custom cursor effects, and interactive micro-interactions throughout.

No frameworks. No build tools. Just clean, well-structured vanilla code.

---

## Pages

- **Home** — Hero section, feature highlights, services preview
- **About** — Studio intro, mission / vision / values
- **Services** — Service cards, pricing tiers, work process
- **Contact** — Contact form with validation, info cards, map section

---

## File Structure

```
/
├── index.html
├── about.html
├── services.html
├── contact.html
├── README.md
│
├── css/
│   ├── global.css      # Shared layout, navbar, footer, buttons, animations
│   ├── home.css        # Hero, features, services preview
│   ├── about.css       # Intro, mission/vision, orb visual
│   ├── services.css    # Service cards, pricing, process steps
│   └── contact.css     # Form, info cards, map, modal
│
└── js/
    ├── global.js       # Loader, cursor, navbar, scroll reveal, page transitions
    ├── home.js         # Particles, mouse parallax, floating cards
    └── contact.js      # Form validation, success modal, map animation
```

---

## Design System

**Color Palette**

| Token | Value | Role |
|---|---|---|
| Background | `#050510` | Page base |
| Card | `rgba(255,255,255,0.04)` | Glass surfaces |
| Neon Purple | `#a78bfa` | Primary accent |
| Neon Blue | `#60a5fa` | Secondary accent |
| Neon Cyan | `#22d3ee` | Highlights |
| Neon Green | `#34d399` | Success states |
| Neon Pink | `#f472b6` | Tertiary accent |
| Text Primary | `#f1f5f9` | Headings, body |
| Text Secondary | `#94a3b8` | Descriptions, labels |

**Typography**
- Headings — [Space Grotesk](https://fonts.google.com/specimen/Space+Grotesk) (700–800)
- Body — [Inter](https://fonts.google.com/specimen/Inter) (400–600)

---

## Features

**Glassmorphism UI**
Frosted glass cards using `backdrop-filter: blur()`, semi-transparent backgrounds, soft glowing borders, and layered shadows throughout every page.

**Animations**
- Page loader with animated progress bar
- Scroll reveal — elements fade and slide in via `IntersectionObserver`
- Floating hero cards with CSS keyframe animations
- Animated orb with three rotating rings
- Particle system — 40 floating particles in the hero
- Mouse parallax on hero visual and floating cards
- 3D tilt effect on cards (`data-tilt` attribute)
- Button ripple effect on click
- Animated number counters
- Smooth page transitions with a scale overlay

**Navigation**

- Fixed navbar that gains blur and border on scroll
- Active link with animated underline indicator
- Mobile hamburger menu with slide-in panel
- Internal links use smooth page transition animation

**Contact Form**

- Real-time field validation on blur and input
- Visual error / success states per field
- Loading state on submit button
- Success modal with animated icon on submission

---

## Running Locally

No installation needed. Open `index.html` directly in a browser, or serve it locally for the best experience:

```bash
# Using Node
npx serve .

# Using Python
python -m http.server 8080
```

Then open `http://localhost:8080`.

---

## Browser Support

Requires a modern browser with support for `backdrop-filter`, CSS Grid, and `IntersectionObserver`.

| Browser | Status |
|---|---|
| Chrome 90+ | Supported |
| Firefox 88+ | Supported |
| Safari 14+ | Supported |
| Edge 90+ | Supported |
| Mobile (iOS / Android) | Supported — cursor effects disabled |

---

## Dependencies (CDN)

- [Font Awesome 6.5](https://fontawesome.com) — icons
- [Google Fonts](https://fonts.google.com) — Inter, Space Grotesk

No npm packages. No bundler required.
