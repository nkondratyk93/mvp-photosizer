export interface PresetSize {
  label: string;
  width: number;
  height: number;
}

export interface MarketplacePreset {
  name: string;
  sizes: PresetSize[];
}

export const MARKETPLACE_PRESETS: MarketplacePreset[] = [
  {
    name: "Etsy",
    sizes: [
      { label: "listing", width: 2700, height: 2025 },
      { label: "thumbnail", width: 570, height: 456 },
    ],
  },
  {
    name: "Amazon",
    sizes: [
      { label: "main", width: 2000, height: 2000 },
      { label: "swatch", width: 1000, height: 1000 },
    ],
  },
  {
    name: "Shopify",
    sizes: [
      { label: "product", width: 2048, height: 2048 },
      { label: "collection", width: 1024, height: 1024 },
    ],
  },
  {
    name: "eBay",
    sizes: [
      { label: "gallery", width: 1600, height: 1600 },
      { label: "thumbnail", width: 500, height: 500 },
    ],
  },
  {
    name: "Walmart",
    sizes: [
      { label: "primary", width: 2000, height: 2000 },
      { label: "secondary", width: 1000, height: 1000 },
    ],
  },
  {
    name: "Poshmark",
    sizes: [{ label: "listing", width: 1200, height: 1200 }],
  },
];
