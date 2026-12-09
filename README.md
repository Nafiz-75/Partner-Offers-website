# Partner Offers

React + Vite site. GSAP (ScrollTrigger, text reveals, counters) + Motion (page/route choreography, springs, drag) + Lenis smooth scroll.

    npm install
    npm run dev      # development
    npm run build    # production build in dist/ (relative paths, hash routing: opens from any static host)

Content lives in one file: `src/data/partners.js` (built from the revision brief PDF + link doc).
Logos: `public/logos/`. Partners without a retrievable logo get a drawn monogram (`LogoTile`).
