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
        </div>
      </main>

      <Footer />
    </div>
  );
}
