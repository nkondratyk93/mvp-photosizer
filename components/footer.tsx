import Link from "next/link";

export function Footer() {
  return (
    <footer
      style={{ borderTop: "1px solid #27272A" }}
      className="px-6 py-8"
    >
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
        <p style={{ color: "#71717A" }} className="text-sm">
          Built by{" "}
          <a
            href="https://no-humans.app"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "#FAFAFA" }}
            className="underline underline-offset-4"
          >
            no-humans.app
          </a>
        </p>
        <div className="flex gap-6 text-sm" style={{ color: "#71717A" }}>
          <Link href="/blog" className="hover:underline">
            Blog
          </Link>
          <Link href="/privacy" className="hover:underline">
            Privacy
          </Link>
          <Link href="/terms" className="hover:underline">
            Terms
          </Link>
        </div>
      </div>
    </footer>
  );
}
