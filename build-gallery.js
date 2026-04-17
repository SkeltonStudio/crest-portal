#!/usr/bin/env node
// Scan /assets/gallery/ for media files and write manifest.json.
// Runs at Vercel build time so dropping files in the dir is enough — no manual list.
const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, 'assets', 'gallery');
const out = path.join(dir, 'manifest.json');
const exts = new Set(['.jpg', '.jpeg', '.png', '.webp', '.gif', '.mp4', '.webm', '.mov']);

if (!fs.existsSync(dir)) {
  fs.mkdirSync(dir, { recursive: true });
}

const files = fs.readdirSync(dir)
  .filter(f => exts.has(path.extname(f).toLowerCase()))
  .filter(f => !f.startsWith('.'))
  .sort();

fs.writeFileSync(out, JSON.stringify(files, null, 2));
console.log(`gallery manifest: ${files.length} item(s) → ${out}`);
