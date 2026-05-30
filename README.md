# ScrollMagic – Magical Scroll Interactions

ScrollMagic is a lightweight, powerful JavaScript library for creating magical scroll-based interactions and animations on the web. It lets you effortlessly react to the user's scroll position — triggering animations, pinning elements, toggling CSS classes, and building rich parallax effects — all with clean, readable code.

## What Is It?

ScrollMagic provides a simple yet flexible API to:

- **Animate on scroll** – Trigger animations or scrub them in sync with the scrollbar.
- **Pin elements** – Make elements stick at a certain scroll position (sticky headers, panels, etc.).
- **Toggle CSS classes** – Add or remove classes based on scroll position.
- **Parallax effects** – Create multi-layered depth and motion effortlessly.
- **Infinite scroll** – Load content dynamically as users continue scrolling.
- **Precise callbacks** – Fire functions at exact scroll positions or while passing through sections.

## Where Can It Be Used?

ScrollMagic is ideal for:

- Landing pages with cinematic scroll-driven storytelling
- Portfolio sites with animated project reveals
- Marketing pages with pinned sections and parallax backgrounds
- Interactive documentation or product showcases
- Any modern web project built with vanilla JS, React, or Next.js

---

## Getting Started (Next.js / React)

This project is pre-configured as a **Next.js** application with ScrollMagic, GSAP (GreenSock), and all animations wired up. Here's how to get it running or integrate it into your own project.

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or later)
- npm (or yarn / pnpm)

### Quick Start

```bash
# Clone the repository
git clone https://github.com/Gozkybrain/Scroll-Animation-Next.JSX.git

cd scroll-animation-Next.JSX

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see it in action.

---

## Integrating ScrollMagic into Your Own Next.js / React Project

### Step 1 – Install Dependencies

ScrollMagic and GSAP are loaded as classic scripts in this project. Copy the required files into your `public/` directory:


### Step 2 – Load Scripts in Your Layout

In your `app/layout.jsx`, use Next.js's `<Script>` component to load the libraries **before** your page becomes interactive:

```jsx
import Script from 'next/script';

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Stylesheets */}
        <link rel="stylesheet" href="/assets/css/normalize.css" />
        <link rel="stylesheet" href="/assets/css/style.css" />
        <link rel="stylesheet" href="/assets/css/demo.css" />

        {/* Scripts – loaded before page is interactive */}
        <Script src="/assets/js/lib/greensock/TweenMax.min.js" strategy="beforeInteractive" />
        <Script src="/assets/js/lib/jquery.min.js" strategy="beforeInteractive" />
        <Script src="/scrollmagic/minified/ScrollMagic.min.js" strategy="beforeInteractive" />
        <Script src="/scrollmagic/minified/plugins/animation.gsap.min.js" strategy="beforeInteractive" />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
```

### Step 3 – Use ScrollMagic in a Client Component

Since ScrollMagic requires the browser's DOM, mark your page as a Client Component and initialize everything inside a `useEffect`:

```jsx
'use client';

import { useEffect } from 'react';

export default function MyPage() {
  useEffect(() => {
    // Access the global libraries loaded via <Script>
    const ScrollMagic = window.ScrollMagic;
    const TweenMax = window.TweenMax;
    const TimelineMax = window.TimelineMax;

    // Create a ScrollMagic controller
    const controller = new ScrollMagic.Controller();

    // Example: Fade in an element when scrolled into view
    new ScrollMagic.Scene({
      triggerElement: '#my-section',
      duration: 300,
    })
      .setTween(TweenMax.from('#my-section', 1, { opacity: 0, y: 50 }))
      .addTo(controller);

    // Cleanup on unmount
    return () => controller.destroy(true);
  }, []);

  return (
    <section id="my-section">
      <h2>Hello World: A Normal Life is Boring</h2>
    </section>
  );
}
```

### Step 4 – Run Your App

```bash
npm run dev
```

That's it! You now have ScrollMagic working inside a modern Next.js application.

---

## Project Structure

```
scroll-animation/
├── app/
│   ├── layout.jsx       # Root layout with script loading
│   ├── page.jsx         # Main page with all scroll animations
│   └── globals.css      # Global styles
├── public/
│   ├── assets/          # CSS, images, and JS libraries
│   └── scrollmagic/     # ScrollMagic core and plugins
├── _legacy/             # Original static HTML version (for reference)
├── package.json
├── next.config.mjs
└── jsconfig.json
```

---

## Key Features

| Feature | Description |
|---|---|
| Scroll-triggered animations | Animate elements as they enter the viewport |
| Element pinning | Sticky elements that lock during scroll |
| CSS class toggling | Add/remove classes at specific scroll points |
| Parallax effects | Multi-layer depth and motion |
| Mobile compatible | Supports touch scrolling via iScroll |
| Lightweight | Only 6KB gzipped |
| Plugin architecture | Easily extendable with custom plugins |

---

## Show Your Support

If this project helped you build something awesome or saved you some time, please consider giving it a **star** on GitHub — it means a lot and helps others discover the project!


