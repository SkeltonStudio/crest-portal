# Crest Portal

Client portal for the Crest Shelf project — St Francis Bay.

- **Live site:** https://crest-portal.vercel.app
- **API:** https://crest-api-2tkp.onrender.com (shared with the legacy MaCAD portfolio)

## Adding gallery items

Drop `.jpg`, `.png`, `.webp`, `.mp4`, `.webm`, `.mov` files into `assets/gallery/` and push.
Vercel runs `build-gallery.js` on deploy and regenerates `manifest.json` automatically.
The Visualisations section hides itself if the folder is empty.
