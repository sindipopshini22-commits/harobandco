# Harob & Co. — scroll-scrubbed hero site (React + Vite + Tailwind)

## Run
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in /dist
```

## Where things live
- `public/video/harob-hero.mp4`  the 8s film, re-encoded for scrubbing (see below)
- `src/hooks/useScrubVideo.js`   scroll -> currentTime, lerped (tune `smoothing`: higher = snappier)
- `src/components/ScrollHero.jsx` sticky 480vh hero, progress rail (hero height = scroll length)
- `src/data/harob.js`            ALL content. Edit here only.

## Fill these slots (data/harob.js)
- `company.email`   the live site hides it behind Cloudflare, so paste it in
- `properties[].img` real photo URLs (cards show a facade placeholder until then)
- `marketStats`     add sourced figures; the stats row appears only when non-empty

## Form
Default: opens WhatsApp with the message pre-filled. To post to your own backend
(Formspree etc.), set `VITE_FORM_ENDPOINT=https://...` in `.env`.

## Video re-encode (already done for you)
Scrubbing is smooth only when every frame is a keyframe:
```bash
ffmpeg -i original.mp4 -an -c:v libx264 -preset slow -crf 20 -g 1 -keyint_min 1 \
  -pix_fmt yuv420p -movflags +faststart public/video/harob-hero.mp4
```

## Images
Listing photos and team portraits load from Harob's own image CDN (`crm-cdn.ams3.cdn.digitaloceanspaces.com`)
through the `img` fields in `src/data/harob.js`. If one fails to load, the card shows a placeholder instead.
To make them permanent, download them into `public/images/` and point `img` at `/images/<file>`.

## Tagline
"Find Your Place in Something Greater" is baked into the video (drawn over the original tagline, which was removed
frame by frame) and also set in `company.tagline` (footer) and the page <title>. To change it again, the video
text has to be re-rendered; the page text lives in `src/data/harob.js`.
