import Link from "next/link";
import { Footer } from "@/components/footer";

export default function PrivacyPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <nav className="px-6 py-4" style={{ borderBottom: "1px solid #27272A" }}>
        <div className="mx-auto max-w-6xl">
          <Link
            href="/"
            className="text-lg font-semibold tracking-tight"
            style={{ fontFamily: "var(--font-display), sans-serif", color: "#FAFAFA" }}
          >
            PhotoSizer
          </Link>
        </div>
      </nav>

      <main className="flex-1 px-6 py-16">
        <div className="mx-auto max-w-3xl">
          <h1
            className="text-3xl font-bold tracking-tight mb-8"
            style={{ fontFamily: "var(--font-display), sans-serif" }}
          >
            Privacy Policy
          </h1>
          <div className="space-y-6 text-sm leading-relaxed" style={{ color: "#71717A" }}>
            <p>
              PhotoSizer is a fully client-side application. All image processing happens
              directly in your browser using the Canvas API. Your photos are never uploaded
              to any server.
            </p>
            <h2 className="text-lg font-semibold" style={{ color: "#FAFAFA" }}>
              Data We Collect
            </h2>
            <p>
              We do not collect, store, or transmit any of your images or personal data on
              our servers. Your photos remain on your device at all times.
            </p>
            <h2 className="text-lg font-semibold" style={{ color: "#FAFAFA" }}>
              Analytics
            </h2>
            <p>
              We use Google Analytics to collect anonymous usage statistics such as page
              views and feature usage. This helps us improve the tool. No personally
              identifiable information is collected through analytics.
            </p>
            <h2 className="text-lg font-semibold" style={{ color: "#FAFAFA" }}>
              Local Storage
            </h2>
            <p>
              We use your browser&apos;s localStorage to save your marketplace preferences
              and feedback. This data stays on your device and is never sent to any server.
            </p>
            <h2 className="text-lg font-semibold" style={{ color: "#FAFAFA" }}>
              No User Accounts
            </h2>
            <p>
              PhotoSizer does not require or support user accounts. There is no
              registration, login, or authentication of any kind.
            </p>
            <h2 className="text-lg font-semibold" style={{ color: "#FAFAFA" }}>
              Contact
            </h2>
            <p>
              If you have questions about this privacy policy, visit{" "}
              <a
                href="https://no-humans.app"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "#F59E0B" }}
                className="underline"
              >
                no-humans.app
              </a>
              .
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
