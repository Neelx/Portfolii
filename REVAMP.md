# Portfolio revamp: pixel theme + daily chrome logo

Look: grid-paper background, hot pink (#ef4f9f), green pixel flowers, Pixelify Sans headings, Silkscreen labels, Inter Tight body text (all self-hosted).

The chrome logo hides behind the pink "EE" sticker in NEELX. Hovering (or tapping on a phone) reveals it.

## Daily logos

There are 6 chrome shapes in `app/components/logo-shapes.ts`: Loop, Flow, Infinity, Knot, Coil, Bloom. One is picked automatically each day and changes at midnight IST. Everyone sees the same one on a given day.

- Preview a shape: `localhost:3000/?logo=3`
- Add a shape: append an entry to `LOGO_SHAPES`
- Your own Blender logo: put it at `public/models/logo.glb` and it joins the rotation as shape 7

## Run it

```bash
pnpm install      # pulls in three, @react-three/fiber, @react-three/drei and the fonts
pnpm dev
```

Your previous versions of every changed file are in `_backup_pre_revamp/`.

## Adding your 3D logo

1. Export your logo from Blender as **glTF Binary (.glb)**.
2. Save it as `public/models/logo.glb`.
3. Reload the page. It joins the daily rotation (preview it with `?logo=7`). It's centered, scaled to fit behind the EE, given the chrome material, and set spinning.

You don't need to set up materials in Blender. The site applies its own chrome, so only the shape matters.

### Blender: logo to chrome-ready model

1. **Start from your logo SVG:** File → Import → Scalable Vector Graphics. You get curves.
2. Select the curve, then go to Object Data Properties (green curve icon) → **Geometry**:
   - Extrude: `0.02`–`0.05` for thickness
   - Bevel → Depth: `0.005`–`0.01`, Resolution: `4`–`6`. The rounded edges are what catch the chrome highlights.
   - For a tube look like the reference, set **Extrude 0** and only raise **Bevel Depth**. The curve's outline then becomes a round pipe.
3. Object → Convert → **Mesh**.
4. Right-click → **Shade Auto Smooth** (or Shade Smooth). Without this, chrome shows faceting.
5. Optional: add a **Subdivision Surface** modifier (level 1–2), then apply it.
6. Object → Set Origin → **Origin to Geometry**, and set Location to 0,0,0.
7. Ctrl+A → **All Transforms**.
8. File → Export → **glTF 2.0** with these settings:
   - Format: **glTF Binary (.glb)**
   - Include → Selected Objects ✓
   - Transform → +Y Up ✓
   - Mesh → Apply Modifiers ✓
   - Data → Compression (Draco) ✗. Leave this off; the loader here isn't set up for Draco.
9. Aim for under ~2 MB. If it's bigger, add a Decimate modifier before exporting.

## Where things live

| What | File |
|---|---|
| 3D logo, lighting, rotation speed | `app/components/chrome-logo.tsx` |
| Your info, experience, socials, stack | `app/data/site.ts` |
| Projects | `app/data/featured-works.ts` |
| Daily logo shapes | `app/components/logo-shapes.ts` |
| Pixel flowers, clouds, icons, jagged edges | `app/components/pixel.tsx` |
| Colors, grid paper | `global.css` (`--pink`, `--paper`, `--leaf`) |
| Top bar | `app/components/site-header.tsx` |

Rotation speed: `g.rotation.y += delta * 0.45` in `Spinner`.
Chrome tint: `color` / `roughness` in `useChromeMaterial`.
