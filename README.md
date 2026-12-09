# REFORM marketing site

Next.js (App Router) + React + Tailwind CSS v4 + TypeScript.

    npm install
    npm run dev

- **Tokens:** `src/app/globals.css` (`@theme` block: colors, type scale, radii, gradient utilities).
- **Links:** `src/config/site.ts`. Replace the remaining `#` placeholders.
- **Fonts:** Inter 600 + 900 via `next/font/google` (self-hosted at build).
- **Layouts:** mobile (<768px), tablet (`md`), desktop (`lg`).

## App and Windows download
The built Vite app is served from `public/app` at `/app`. Next.js rewrites app
deep links to its `index.html`, including the authentication callback. To update
it, replace the contents of `public/app` with a fresh Vite `dist` build that
supports the `/app` base path.
Keep `Reform_App_Icon.png` and its `apple-touch-icon` link in `index.html` when
replacing the build so iOS home-screen shortcuts retain the app icon.

The Windows download is `public/downloads/Reform.exe`. Replace that file when
publishing a new desktop release. Deploy both directories with the site; the
hosting provider must support serving the installer (about 86 MiB) as a static
file and Next.js rewrites.

## How the desktop layout works
At `lg` (1024px+) every section is a "stage" matching the Figma 1920px frame. `--u` = 1 design px (`min(100vw, 1920px) / 1920`), and elements place
themselves with `--x/--y/--w/--h/--fs` via `dv()` in `src/lib/desk.tsx`, using the exact numbers from Figma. Below `lg`, the same markup
reflows as normal stacked mobile/tablet layouts. Art clusters (`Art`) position layers in % of their own box, so they scale identically everywhere.

## Asset notes
- PNG exports are @2x, so display size = natural size / 2.
- `Reform_Tilt.png`, `Tile_TextNotes.png`, `Tile_3DModels.png` were cropped from your mock PNG (not supplied as files) at ~1.45x: swap in the originals when you have them.
- The dot grid in the hero/CTA is generated in CSS (`.dots`); the mock's dot texture wasn't provided as a file.
