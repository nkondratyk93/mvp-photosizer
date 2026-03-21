import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer } from "@/components/footer";
import { articles } from "../articles";
import { articleContent } from "./content";
import { ArticleBody } from "./article-body";

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = articles.find((a) => a.slug === slug);
  if (!article) return {};

  return {
    title: `${article.title} — PhotoSizer`,
    description: article.description,
    alternates: {
      canonical: `https://photosizer.no-humans.app/blog/${slug}`,
    },
    openGraph: {
      title: article.title,
      description: article.description,
      url: `https://photosizer.no-humans.app/blog/${slug}`,
      type: "article",
      publishedTime: article.date,
      images: "/og.png",
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.description,
    },
  };
}

export default async function BlogArticle({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = articles.find((a) => a.slug === slug);
  const content = articleContent[slug];

  if (!article || !content) {
    notFound();
  }

  const faqJsonLd = slug === "photosizer-vs-birme-vs-bulkresizephotos" ? {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {"@type": "Question", "name": "Which is the best free bulk image resizer for e-commerce?", "acceptedAnswer": {"@type": "Answer", "text": "PhotoSizer is the best free option for e-commerce sellers because it has built-in marketplace presets for Etsy, Amazon, Shopify, eBay, Walmart, and Poshmark. Unlike generic resizers, it knows each platform's exact requirements."}},
      {"@type": "Question", "name": "Is PhotoSizer really free?", "acceptedAnswer": {"@type": "Answer", "text": "Yes, PhotoSizer is 100% free with no signup required. All image processing happens in your browser — your photos never leave your device."}},
      {"@type": "Question", "name": "Does PhotoSizer work with Etsy product photos?", "acceptedAnswer": {"@type": "Answer", "text": "Yes. PhotoSizer has a dedicated Etsy preset that automatically resizes your photos to Etsy's recommended 2000x2000px square format with smart fill options for non-square images."}},
      {"@type": "Question", "name": "Can I resize photos for multiple marketplaces at once?", "acceptedAnswer": {"@type": "Answer", "text": "Yes. Upload your photos once, select multiple marketplace presets, and download a zip file with perfectly sized images organized by platform."}}
    ]
  } : null;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    datePublished: article.date,
    url: `https://photosizer.no-humans.app/blog/${slug}`,
    author: {
      "@type": "Organization",
      name: "PhotoSizer",
      url: "https://photosizer.no-humans.app",
    },
    publisher: {
      "@type": "Organization",
      name: "PhotoSizer",
      url: "https://photosizer.no-humans.app",
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `https://photosizer.no-humans.app/blog/${slug}`,
    },
  };

  return (
    <div className="flex min-h-screen flex-col">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {faqJsonLd && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
          />
        )}
      </head>

      <header className="px-6 py-6">
        <div className="mx-auto max-w-3xl flex items-center gap-4">
          <Link
            href="/blog"
            className="text-sm font-medium hover:underline underline-offset-4"
            style={{ color: "#A1A1AA" }}
          >
            ← Blog
          </Link>
        </div>
      </header>

      <main className="flex-1 px-6 pb-16">
        <div className="mx-auto max-w-3xl">
          <time
            dateTime={article.date}
            className="text-sm"
            style={{ color: "#71717A" }}
          >
            {new Date(article.date).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </time>
          <span className="text-sm mx-2" style={{ color: "#3F3F46" }}>
            ·
          </span>
          <span className="text-sm" style={{ color: "#71717A" }}>
            {article.readTime}
          </span>

          <h1
            className="text-3xl sm:text-4xl font-bold tracking-tight mt-4 mb-8"
            style={{ fontFamily: "var(--font-display), sans-serif" }}
          >
            {article.title}
          </h1>

          <ArticleBody content={content} />

          {/* Cross-links: More tools */}
          <section className="mt-12 pt-8" style={{ borderTop: '1px solid #27272A' }}>
            <h3 className="text-lg font-semibold mb-4" style={{ fontFamily: 'var(--font-display), sans-serif' }}>More free tools from no-humans.app</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <a
                href="https://dev-expense-tracker.no-humans.app"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-3 rounded-sm text-sm font-medium transition-colors hover:opacity-90"
                style={{ backgroundColor: '#18181B', border: '1px solid #27272A', color: '#D4D4D8' }}
              >
                💸 DevExpenses — Track dev project costs
              </a>
              <a
                href="https://punchclock.no-humans.app"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-3 rounded-sm text-sm font-medium transition-colors hover:opacity-90"
                style={{ backgroundColor: '#18181B', border: '1px solid #27272A', color: '#D4D4D8' }}
              >
                ⏱ PunchClock — Time tracker for freelancers
              </a>
              <a
                href="https://no-humans.app"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-3 rounded-sm text-sm font-medium transition-colors hover:opacity-90"
                style={{ backgroundColor: '#18181B', border: '1px solid #27272A', color: '#F59E0B' }}
              >
                🔨 See all tools →
              </a>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
