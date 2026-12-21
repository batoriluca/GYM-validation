# Design assets (not served)

Source and archive images kept out of `public/` so they are not deployed.
Nothing in `src/` references these files.

- `img/gym-logo-mark.png` – full-size master (3024 px) of the logo mark. The
  site uses resized copies: `public/img/gym-logo-mark-200.png` (CSS mask) and
  `public/img/gym-logo-mark-600.png` (Open Graph image).
- `platform/post-studio.jpg` – original of `public/platform/post-studio.webp`.
- `screenshots/`, `img/`, `icons/`, `GYM_logo3.png` – earlier screenshots and
  artwork no longer used by the landing page.

`public/img/el1.png` was downscaled from 6750 px to 3840 px wide (the largest
size Next.js ever serves); the 6750 px original is in git history.
