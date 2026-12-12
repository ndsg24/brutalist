# Changelog

## Unreleased

- Split the eight designs into independently runnable and buildable Next.js workspaces. Keep all published multilingual storefront and catalog URLs, with a separate Next.js runtime for each design.

### Storefront

- Added a proposal gallery and seven storefront directions from Figma. Each has a responsive landing, localized catalog and category URLs, shared cart and checkout, and inquiry dialogs. The original maximalist demo keeps its existing URL.

- Browse the maximalist storefront in Spanish, English, and Portuguese. The language switcher opens the same page in the selected language on the GitHub Pages demo.
- Explore 16 brands through hanging tags, browse clothing and footwear collections, and play community reels in a dialog.
- Filter the sample catalog by category, brand, or size. Add items by SKU and size, keep the cart after a reload, and try pickup, delivery, and a simulated checkout in Chilean pesos.
- Open inquiry forms as dialogs on desktop and bottom sheets on mobile. Forms validate entries before showing the inquiry preview.

### Layout and loading

- Reworked the hero, catalog ribbon, and brand rack for ultrawide screens. Section backgrounds reach the edges, responsive images use panoramic crops, and display type keeps its desktop scale.
- Load the active language dictionary on demand. Inquiry forms, the collection selector, and the reel player load when opened.
- Read the cover and catalog without JavaScript. With JavaScript enabled, the full-screen loader closes when the cover becomes usable.

### Demo and delivery

- Added a static export under `/conceoutlet/`, with direct links to each language and catalog category. The demo includes `noindex` and uses sample inventory.
- Added a GitHub Actions workflow that checks pull requests and deploys verified builds from `main`. Playwright checks the exported pages, links, and assets in mobile, desktop, and ultrawide layouts.
- Adopted English Conventional Commits. Husky checks message syntax locally, and GitHub Actions checks the branch history before deployment.
