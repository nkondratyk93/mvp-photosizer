import Link from "next/link";
import { Footer } from "@/components/footer";

export default function TermsPage() {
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
            Terms of Service
          </h1>
          <div className="space-y-6 text-sm leading-relaxed" style={{ color: "#71717A" }}>
            <h2 className="text-lg font-semibold" style={{ color: "#FAFAFA" }}>
              Acceptance of Terms
            </h2>
            <p>
              By using PhotoSizer, you agree to these terms of service. If you do not
              agree, please do not use the tool.
            </p>
            <h2 className="text-lg font-semibold" style={{ color: "#FAFAFA" }}>
              Service Description
            </h2>
            <p>
              PhotoSizer is a free, browser-based tool for resizing product photos to
              marketplace-specific dimensions. All processing occurs locally in your
              browser.
            </p>
            <h2 className="text-lg font-semibold" style={{ color: "#FAFAFA" }}>
              No Warranty
            </h2>
            <p>
              This tool is provided &ldquo;as is&rdquo; without any warranties, express or
              implied. We do not guarantee the accuracy of resized images or their
              suitability for any particular marketplace&apos;s requirements, as platform
              requirements may change.
            </p>
            <h2 className="text-lg font-semibold" style={{ color: "#FAFAFA" }}>
              Limitation of Liability
            </h2>
            <p>
              We are not liable for any damages or losses resulting from the use of this
              tool, including but not limited to rejected listings, lost sales, or any
              decisions made based on the output of this tool. Use at your own risk.
            </p>
            <h2 className="text-lg font-semibold" style={{ color: "#FAFAFA" }}>
              Modifications
            </h2>
            <p>
              We reserve the right to modify these terms at any time. Continued use of the
              tool after changes constitutes acceptance of the updated terms.
            </p>
            <h2 className="text-lg font-semibold" style={{ color: "#FAFAFA" }}>
              Contact
            </h2>
            <p>
              For questions about these terms, visit{" "}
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
