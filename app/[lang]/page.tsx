import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Footer } from '@/components/footer';
import { MARKETPLACE_PRESETS } from '@/lib/marketplace-presets';
import { translations, supportedLangs, type SupportedLang } from './translations';

const allLangs = ['en', ...supportedLangs];

export function generateStaticParams() {
  return supportedLangs.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const t = translations[lang];
  if (!t) return {};

  const langAlternates: Record<string, string> = {
    'x-default': 'https://photosizer.no-humans.app',
    en: 'https://photosizer.no-humans.app',
  };
  for (const l of supportedLangs) {
    langAlternates[l] = `https://photosizer.no-humans.app/${l}`;
  }

  return {
    title: t.metaTitle,
    description: t.metaDescription,
    alternates: {
      canonical: `https://photosizer.no-humans.app/${lang}`,
      languages: langAlternates,
    },
    openGraph: {
      title: t.metaTitle,
      description: t.metaDescription,
      url: `https://photosizer.no-humans.app/${lang}`,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: t.metaTitle,
      description: t.metaDescription,
    },
  };
}

const featureIcons = ['📐', '📤', '🎨', '📁', '🔒', '👁️'];

const steps = [
  { num: '01' },
  { num: '02' },
  { num: '03' },
];

export default async function LangLandingPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const t = translations[lang];
  if (!t) notFound();

  return (
    <div className="min-h-screen flex flex-col">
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
            {t.headline}
          </h1>
          <p className="mt-6 max-w-xl text-lg sm:text-xl" style={{ color: '#71717A' }}>
            {t.subtitle}
          </p>
          <Link
            href="/app"
            className="mt-10 inline-block text-lg font-semibold px-8 py-4 rounded-sm transition-opacity hover:opacity-90"
            style={{ backgroundColor: '#F59E0B', color: '#09090B' }}
          >
            {t.cta}
          </Link>

          {/* Stats */}
          <div
            className="mt-16 flex flex-wrap gap-8 sm:gap-16 py-6 px-8 rounded-sm"
            style={{ backgroundColor: '#18181B', border: '1px solid #27272A' }}
          >
            {[
              { value: '6', label: t.statsMarketplaces },
              { value: '20', label: t.statsPhotos },
              { value: '0', label: t.statsUploads },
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
            {t.everythingYouNeed}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {t.features.map((f, i) => (
              <div
                key={f.title}
                className="p-6 rounded-sm"
                style={{ backgroundColor: '#18181B', border: '1px solid #27272A' }}
              >
                <div className="text-2xl mb-4">{featureIcons[i]}</div>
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
            {t.howItWorks}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {t.steps.map((s, i) => (
              <div key={steps[i].num} className="flex flex-col gap-3">
                <span
                  className="text-4xl font-bold"
                  style={{ fontFamily: 'var(--font-display), sans-serif', color: '#F59E0B' }}
                >
                  {steps[i].num}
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
            {t.supportedMarketplaces}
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
                      style={{ fontFamily: 'var(--font-mono), monospace', color: '#71717A' }}
                    >
                      {s.label}: {s.width}×{s.height}px
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <div
            className="p-8 rounded-sm"
            style={{ backgroundColor: '#18181B', border: '1px solid #27272A' }}
          >
            <p className="text-lg italic leading-relaxed" style={{ color: '#FAFAFA' }}>
              {t.testimonial}
            </p>
            <p className="mt-4 text-sm" style={{ color: '#71717A' }}>
              {t.testimonialAuthor}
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
            {t.readyTitle}
          </h2>
          <Link
            href="/app"
            className="inline-block text-lg font-semibold px-8 py-4 rounded-sm transition-opacity hover:opacity-90"
            style={{ backgroundColor: '#F59E0B', color: '#09090B' }}
          >
            {t.cta}
          </Link>
        </div>
      </section>

      <div className="flex-1" />

      {/* Footer with language switcher */}
      <footer style={{ borderTop: '1px solid #27272A' }} className="px-6 py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
          <p style={{ color: '#71717A' }} className="text-sm">
            Built by{' '}
            <a
              href="https://no-humans.app"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: '#FAFAFA' }}
              className="underline underline-offset-4"
            >
              no-humans.app
            </a>
          </p>
          <div className="flex gap-6 text-sm" style={{ color: '#71717A' }}>
            <Link href="/blog" className="hover:underline">Blog</Link>
            <Link href="/privacy" className="hover:underline">Privacy</Link>
            <Link href="/terms" className="hover:underline">Terms</Link>
          </div>
        </div>
        {/* Language switcher */}
        <div className="mx-auto max-w-6xl mt-4 flex justify-center gap-3 text-xs" style={{ color: '#52525B' }}>
          <Link href="/" className={lang === 'en' ? 'underline' : 'hover:underline'} style={lang === 'en' ? { color: '#A1A1AA' } : {}}>EN</Link>
          <span>|</span>
          {supportedLangs.map((l, i) => (
            <span key={l}>
              <Link href={`/${l}`} className={lang === l ? 'underline' : 'hover:underline'} style={lang === l ? { color: '#A1A1AA' } : {}}>{l.toUpperCase()}</Link>
              {i < supportedLangs.length - 1 && <span className="ml-3">|</span>}
            </span>
          ))}
        </div>
      </footer>
    </div>
  );
}
