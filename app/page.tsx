'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Footer } from '@/components/footer';
import {
  LayoutGrid,
  Upload,
  Paintbrush,
  FolderDown,
  ShieldCheck,
  Eye,
} from 'lucide-react';
import { MARKETPLACE_PRESETS } from '@/lib/marketplace-presets';

const variants = {
  A: {
    headline: "Resize once.\nList everywhere.",
    subtitle:
      "Upload product photos, pick marketplaces, download perfectly sized images.",
    cta: "Start Resizing \u2192",
  },
  B: {
    headline: "Stop resizing the same photo\nfour different ways.",
    subtitle:
      "One upload. Six marketplaces. Perfect dimensions every time.",
    cta: "Resize Now \u2014 Free",
  },
};

function useABVariant() {
  const [variant] = useState<'A' | 'B'>(() => {
    if (typeof window === 'undefined') return 'A';
    const stored = document.cookie.match(/ab_variant=([AB])/);
    if (stored) return stored[1] as 'A' | 'B';
    const v = Math.random() < 0.5 ? 'A' : 'B';
    document.cookie = `ab_variant=${v};path=/;max-age=${60 * 60 * 24 * 30}`;
    if (window.gtag) window.gtag('event', 'ab_impression', { variant: v });
    return v;
  });
  return variant;
}

const features = [
  {
    icon: LayoutGrid,
    title: '6+ Marketplace Presets',
    desc: 'Etsy, Amazon, Shopify, eBay, Walmart, Poshmark \u2014 exact pixel dimensions. No googling sizes.',
  },
  {
    icon: Upload,
    title: 'Bulk Upload',
    desc: 'Drag 20 product photos at once. All resized for all platforms simultaneously. 30 minutes \u2192 30 seconds.',
  },
  {
    icon: Paintbrush,
    title: 'Smart Fill',
    desc: 'Square platform, rectangular photo? White fill, transparent, or blur-extend. Product stays centered.',
  },
  {
    icon: FolderDown,
    title: 'Organized Downloads',
    desc: 'One zip, one folder per platform. Etsy/ Amazon/ Shopify/ \u2014 drag into each listing tool.',
  },
  {
    icon: ShieldCheck,
    title: 'Privacy First',
    desc: 'Every pixel processed in your browser. Photos never leave your computer. Zero server uploads.',
  },
  {
    icon: Eye,
    title: 'Preview Before Download',
    desc: "See how each image looks at every platform\u2019s dimensions before you commit.",
  },
];

const steps = [
  { num: '01', title: 'Upload Photos', desc: 'Drag and drop up to 20 product images at once.' },
  { num: '02', title: 'Select Marketplaces', desc: 'Pick from 6+ presets with exact dimensions.' },
  { num: '03', title: 'Download Zip', desc: 'Get organized folders \u2014 one per platform, ready to upload.' },
];

const hreflangs = [
  { lang: 'en', href: 'https://photosizer.no-humans.app' },
  { lang: 'es', href: 'https://photosizer.no-humans.app/es' },
  { lang: 'de', href: 'https://photosizer.no-humans.app/de' },
  { lang: 'fr', href: 'https://photosizer.no-humans.app/fr' },
  { lang: 'pt', href: 'https://photosizer.no-humans.app/pt' },
  { lang: 'ja', href: 'https://photosizer.no-humans.app/ja' },
  { lang: 'x-default', href: 'https://photosizer.no-humans.app' },
];

export default function LandingPage() {
  const variant = useABVariant();
  const v = variants[variant];

  const handleCTAClick = () => {
    if (window.gtag) {
      window.gtag('event', 'ab_cta_click', { variant });
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <head>
        {hreflangs.map((h) => (
          <link key={h.lang} rel="alternate" hrefLang={h.lang} href={h.href} />
        ))}
      </head>
      {/* Nav */}
      <nav className="px-6 py-4" style={{ borderBottom: '1px solid #27272A' }}>
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <span
            className="text-lg font-semibold tracking-tight"
            style={{ fontFamily: 'var(--font-display), sans-serif', color: '#FAFAFA' }}
          >
            PhotoSizer
          </span>
          <Link
            href="/app"
            className="text-sm font-medium px-4 py-2 rounded-sm transition-colors"
            style={{ backgroundColor: '#F59E0B', color: '#09090B' }}
            onClick={handleCTAClick}
          >
            Open App
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="px-6 py-20 sm:py-32">
        <div className="mx-auto max-w-6xl">
          <h1
            className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight whitespace-pre-line"
            style={{ fontFamily: 'var(--font-display), sans-serif', color: '#FAFAFA' }}
          >
            {v.headline}
          </h1>
          <p
            className="mt-6 max-w-xl text-lg sm:text-xl"
            style={{ color: '#71717A' }}
          >
            {v.subtitle}
          </p>
          <Link
            href="/app"
            onClick={handleCTAClick}
            className="mt-10 inline-block text-lg font-semibold px-8 py-4 rounded-sm transition-opacity hover:opacity-90"
            style={{ backgroundColor: '#F59E0B', color: '#09090B' }}
          >
            {v.cta}
          </Link>

          {/* Stats bar */}
          <div
            className="mt-16 flex flex-wrap gap-8 sm:gap-16 py-6 px-8 rounded-sm"
            style={{ backgroundColor: '#18181B', border: '1px solid #27272A' }}
          >
            {[
              { value: '6', label: 'Marketplaces' },
              { value: '20', label: 'Photos Max' },
              { value: '0', label: 'Server Uploads' },
            ].map((s) => (
              <div key={s.label}>
                <span
                  className="text-3xl font-bold"
                  style={{ fontFamily: 'var(--font-display), sans-serif', color: '#F59E0B' }}
                >
                  {s.value}
                </span>
                <span className="ml-2 text-sm" style={{ color: '#71717A' }}>
                  {s.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <h2
            className="text-3xl font-bold tracking-tight mb-12"
            style={{ fontFamily: 'var(--font-display), sans-serif' }}
          >
            Everything you need
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {features.map((f) => (
              <div
                key={f.title}
                className="p-6 rounded-sm"
                style={{ backgroundColor: '#18181B', border: '1px solid #27272A' }}
              >
                <f.icon size={24} style={{ color: '#F59E0B' }} className="mb-4" />
                <h3
                  className="text-lg font-semibold mb-2"
                  style={{ fontFamily: 'var(--font-display), sans-serif' }}
                >
                  {f.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: '#71717A' }}>
                  {f.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <h2
            className="text-3xl font-bold tracking-tight mb-12"
            style={{ fontFamily: 'var(--font-display), sans-serif' }}
          >
            How it works
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {steps.map((s) => (
              <div key={s.num} className="flex flex-col gap-3">
                <span
                  className="text-4xl font-bold"
                  style={{ fontFamily: 'var(--font-display), sans-serif', color: '#F59E0B' }}
                >
                  {s.num}
                </span>
                <h3
                  className="text-xl font-semibold"
                  style={{ fontFamily: 'var(--font-display), sans-serif' }}
                >
                  {s.title}
                </h3>
                <p className="text-sm" style={{ color: '#71717A' }}>
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Marketplace presets */}
      <section className="px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <h2
            className="text-3xl font-bold tracking-tight mb-12"
            style={{ fontFamily: 'var(--font-display), sans-serif' }}
          >
            Supported marketplaces
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {MARKETPLACE_PRESETS.map((mp) => (
              <div
                key={mp.name}
                className="p-6 rounded-sm"
                style={{ backgroundColor: '#18181B', border: '1px solid #27272A' }}
              >
                <h3
                  className="text-lg font-semibold mb-3"
                  style={{ fontFamily: 'var(--font-display), sans-serif' }}
                >
                  {mp.name}
                </h3>
                <div className="flex flex-col gap-1">
                  {mp.sizes.map((s) => (
                    <span
                      key={s.label}
                      className="text-sm"
                      style={{
                        fontFamily: 'var(--font-mono), monospace',
                        color: '#71717A',
                      }}
                    >
                      {s.label}: {s.width}&times;{s.height}px
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social proof */}
      <section className="px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <div
            className="p-8 rounded-sm"
            style={{ backgroundColor: '#18181B', border: '1px solid #27272A' }}
          >
            <p className="text-lg italic leading-relaxed" style={{ color: '#FAFAFA' }}>
              &ldquo;I list on 4 platforms. Used to spend 45 minutes resizing the same 10 photos
              four different ways. PhotoSizer does it in one click.&rdquo;
            </p>
            <p className="mt-4 text-sm" style={{ color: '#71717A' }}>
              &mdash; Multi-platform seller
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-20">
        <div className="mx-auto max-w-6xl text-center">
          <h2
            className="text-3xl font-bold tracking-tight mb-6"
            style={{ fontFamily: 'var(--font-display), sans-serif' }}
          >
            Ready to stop wasting time?
          </h2>
          <Link
            href="/app"
            onClick={handleCTAClick}
            className="inline-block text-lg font-semibold px-8 py-4 rounded-sm transition-opacity hover:opacity-90"
            style={{ backgroundColor: '#F59E0B', color: '#09090B' }}
          >
            {v.cta}
          </Link>
        </div>
      </section>

      <div className="flex-1" />
      <Footer />
      {/* Language switcher */}
      <div className="px-6 pb-6 flex justify-center gap-3 text-xs" style={{ color: '#52525B' }}>
        <span className="underline" style={{ color: '#A1A1AA' }}>EN</span>
        <span>|</span>
        <Link href="/es" className="hover:underline">ES</Link>
        <span>|</span>
        <Link href="/de" className="hover:underline">DE</Link>
        <span>|</span>
        <Link href="/fr" className="hover:underline">FR</Link>
        <span>|</span>
        <Link href="/pt" className="hover:underline">PT</Link>
        <span>|</span>
        <Link href="/ja" className="hover:underline">JA</Link>
      </div>
    </div>
  );
}
