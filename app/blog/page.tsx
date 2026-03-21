import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/footer";
import { articles } from "./articles";

export const metadata: Metadata = {
  title: "Blog — PhotoSizer",
  description:
    "Guides, tips, and comparisons for e-commerce product photo resizing. Learn how to get the perfect image size for every marketplace.",
  alternates: {
    canonical: "https://photosizer.no-humans.app/blog",
  },
  openGraph: {
    title: "Blog — PhotoSizer",
    description:
      "Guides, tips, and comparisons for e-commerce product photo resizing.",
    url: "https://photosizer.no-humans.app/blog",
    type: "website",
  },
};

export default function BlogIndex() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="px-6 py-6">
        <div className="mx-auto max-w-3xl">
          <Link
            href="/"
            className="text-sm font-medium hover:underline underline-offset-4"
            style={{ color: "#A1A1AA" }}
          >
            ← PhotoSizer
          </Link>
        </div>
      </header>

      <main className="flex-1 px-6 pb-16">
        <div className="mx-auto max-w-3xl">
          <h1
            className="text-4xl font-bold tracking-tight mb-2"
            style={{ fontFamily: "var(--font-display), sans-serif" }}
          >
            Blog
          </h1>
          <p className="text-lg mb-12" style={{ color: "#A1A1AA" }}>
            Guides and tips for e-commerce product photography
          </p>

          <div className="space-y-10">
            {articles.map((article) => (
              <article key={article.slug}>
                <Link href={`/blog/${article.slug}`} className="group block">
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
                  <h2
                    className="text-xl font-semibold mt-1 mb-2 group-hover:underline underline-offset-4"
                    style={{ fontFamily: "var(--font-display), sans-serif" }}
                  >
                    {article.title}
                  </h2>
                  <p style={{ color: "#A1A1AA" }} className="leading-relaxed">
                    {article.description}
                  </p>
                  <span
                    className="text-sm mt-2 inline-block"
                    style={{ color: "#71717A" }}
                  >
                    {article.readTime}
                  </span>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
