# PhotoSizer

Bulk product photo resizer for e-commerce sellers. Upload once, get perfectly sized images for every marketplace — Etsy, Amazon, Shopify, eBay, Walmart, Poshmark. All processing happens in your browser. Zero server uploads.

**Live:** https://photosizer.no-humans.app

## Features
- Drag-and-drop bulk upload (up to 20 images)
- 6 marketplace presets with exact dimensions (Etsy, Amazon, Shopify, eBay, Walmart, Poshmark)
- Smart fill options: white fill, transparent, blur-extend for aspect ratio mismatches
- Real-time preview at each platform's target dimensions
- Download as organized zip (one folder per platform)
- 100% client-side via Canvas API — photos never leave your device
- localStorage persists your marketplace selections

## Tech Stack
Next.js 15, Tailwind CSS, shadcn/ui, JSZip, Canvas API, localStorage

## Development
```bash
npm install && npm run dev
```
Open http://localhost:3000
