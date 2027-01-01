# Google Ads images and videos

Everything lands in `out/` (not in git). Run from the repo root.

```bash
node scripts/ad-assets/render-v3.mjs [filter]          # 12 images x 3 shapes, JPG at 2x, in out/v3/
node scripts/ad-assets/video-v3.mjs [name] [size]      # 8 videos x 3 sizes (1440 px on the short side), MP4 without sound, in out/video-v3/
node scripts/ad-assets/render-v4.mjs [filter]          # daylight ads in 1.91:1, 1:1 and 4:5, at 3x, in out/v4/
node scripts/ad-assets/render-v5.mjs [filter]          # posters without sky or app screens (dictionary, bill, ticket rail, three times, big business), 3 shapes, in out/v5/
STILLS=1,6,-0.5 node scripts/ad-assets/video-v3.mjs rooster 16x9   # single moments, to check a layout
```

- `sky-kit.mjs`: the sky by day and by night, the type, the dial as a sun, the ticket, and the website's live app scenes
  (`src/scripts/ring-scenes/sky-*.ts`) in a laptop screen or a phone. Change a scene and the ads follow.
- The price is in `PRICE` in `sky-kit.mjs`; keep it the same as on the pricing page. Automatic scheduling is not in the
  EUR 2 plan, so ads about it name its own price.
- `beeld-*` images have no words: Google puts its own headlines next to them.
- No drawn buttons: Google adds the real one.
- `render.mjs`, `render-v2.mjs`, `cuts.mjs`, `video.mjs`, `kit.mjs` and `app-screens.mjs` make the older ads (green and
  cream, December 2026).

## Facebook cover photos

```bash
node scripts/ad-assets/facebook-cover.mjs   # 2 covers, PNG, in out/facebook/
```

## App Store and Google Play screenshots

```bash
node scripts/ad-assets/render-store.mjs [filter]   # PNGs in out/store/apple and out/store/google
```

The live `sky-*` scenes full-bleed, no captions or backgrounds, so the store shows the app as it is: iPhone 6.9" 1320x2868 and
Android phone 1080x2160 (4 employee screens), iPad 13" 2752x2064 and laptop/tablet/Chromebook 2560x1600 (5 manager screens).
The scene is laid out at the target's shape (`dress(page, size)` in `sky-kit.mjs`), so nothing is cropped or letterboxed.
