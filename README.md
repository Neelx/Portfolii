# neelx.live

Portfolio of Indraneel Patil (Neelx), a full-stack developer.

Built with Next.js 13, TypeScript, Tailwind CSS and Three.js (React Three Fiber). Deployed on Vercel.

## Features

- Pixel theme: grid paper, hot pink, pixel fonts (Pixelify Sans + Silkscreen), green pixel flowers
- A rotating chrome 3D logo behind the "EE" in NEELX that changes **every day** (6 shapes, rolls over at midnight IST)
- Project cards with lazy-loaded, compressed video previews
- Live GitHub contributions graph
- Shout-out to Franky Rizardo with a Spotify preview player

## Run locally

```bash
pnpm install
pnpm dev
```

Create `.env.local` with:

```
GITHUB_TOKEN=   # GitHub personal access token (read:user) for the contributions graph
```

## Where things live

| What | File |
|---|---|
| Homepage | `app/page.tsx` |
| About / Contact | `app/about/page.tsx`, `app/contact/page.tsx` |
| Your info, experience, socials, tech stack, shout-out | `app/data/site.ts` |
| Projects | `app/data/featured-works.ts` |
| 3D logo: lighting, spin, material | `app/components/chrome-logo.tsx` |
| The 6 daily logo shapes | `app/components/logo-shapes.ts` |
| Pixel flowers, clouds, icons, jagged edges | `app/components/pixel.tsx` |
| Colors and grid paper | `global.css` |
| GitHub graph API | `pages/api/github-contributions.ts` |

### Logos

- Preview a shape: `localhost:3000/?logo=1` … `?logo=6`
- Add your own Blender logo: export as `.glb` → `public/models/logo.glb`. It joins the daily rotation as shape 7 (see Blender tips below).

### Project videos

Keep previews small: 1280 px wide, 30 fps, no audio, H.264 MP4, plus a poster image.

```bash
ffmpeg -i input.mov -an -vf "scale=1280:-2,fps=30" -c:v libx264 -preset veryfast -crf 28 \
  -pix_fmt yuv420p -movflags +faststart public/videos/web/name.mp4
ffmpeg -ss 1 -i public/videos/web/name.mp4 -frames:v 1 -q:v 4 public/videos/web/name.jpg
```

Then add an entry in `app/data/featured-works.ts`.

## Blender → logo.glb

1. File → Import → SVG of your logo
2. Curve properties → Geometry: Bevel Depth `0.005–0.01` (Extrude `0` for a round tube)
3. Object → Convert → Mesh, then Shade Smooth
4. Set Origin → Origin to Geometry, Location `0,0,0`, Ctrl+A → All Transforms
5. Export glTF 2.0 → **.glb**, Selected Objects, +Y Up, Apply Modifiers, **no Draco**, under ~2 MB

The site applies its own chrome material, so you don't need materials in Blender.

## Credits

Originally started from [chronark.com](https://github.com/chronark/chronark.com) (MIT, see `LICENSE`). Chrome logo style inspired by Franky Rizardo's FLOW visuals.
