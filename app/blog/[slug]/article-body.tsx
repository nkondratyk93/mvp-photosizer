"use client";

import { useMemo } from "react";

function parseMarkdown(md: string): string {
  let html = md.trim();

  // Tables
  html = html.replace(
    /^(\|.+\|)\n(\|[\s:|-]+\|)\n((?:\|.+\|\n?)+)/gm,
    (_match, header: string, _sep: string, body: string) => {
      const headers = header
        .split("|")
        .filter((c: string) => c.trim())
        .map((c: string) => `<th style="padding:8px 12px;text-align:left;border-bottom:2px solid #3F3F46;font-weight:600">${c.trim()}</th>`)
        .join("");
      const rows = body
        .trim()
        .split("\n")
        .map((row: string) => {
          const cells = row
            .split("|")
            .filter((c: string) => c.trim())
            .map((c: string) => `<td style="padding:8px 12px;border-bottom:1px solid #27272A">${c.trim()}</td>`)
            .join("");
          return `<tr>${cells}</tr>`;
        })
        .join("");
      return `<div style="overflow-x:auto;margin:1.5rem 0"><table style="width:100%;border-collapse:collapse;font-size:0.875rem"><thead><tr>${headers}</tr></thead><tbody>${rows}</tbody></table></div>`;
    }
  );

  // Headers
  html = html.replace(/^### (.+)$/gm, '<h3 style="font-size:1.125rem;font-weight:600;margin-top:2rem;margin-bottom:0.75rem;font-family:var(--font-display),sans-serif">$1</h3>');
  html = html.replace(/^## (.+)$/gm, '<h2 style="font-size:1.375rem;font-weight:700;margin-top:2.5rem;margin-bottom:1rem;font-family:var(--font-display),sans-serif">$1</h2>');

  // Bold
  html = html.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");

  // Inline code
  html = html.replace(/`([^`]+)`/g, '<code style="background:#27272A;padding:2px 6px;border-radius:4px;font-family:var(--font-mono),monospace;font-size:0.875em">$1</code>');

  // Links
  html = html.replace(
    /\[([^\]]+)\]\(([^)]+)\)/g,
    '<a href="$2" style="color:#60A5FA;text-decoration:underline;text-underline-offset:4px">$1</a>'
  );

  // Unordered lists
  html = html.replace(
    /^((?:- .+\n?)+)/gm,
    (match) => {
      const items = match
        .trim()
        .split("\n")
        .map((line) => `<li style="margin-bottom:0.375rem">${line.replace(/^- /, "")}</li>`)
        .join("");
      return `<ul style="list-style:disc;padding-left:1.5rem;margin:1rem 0">${items}</ul>`;
    }
  );

  // Ordered lists
  html = html.replace(
    /^((?:\d+\. .+\n?)+)/gm,
    (match) => {
      const items = match
        .trim()
        .split("\n")
        .map((line) => `<li style="margin-bottom:0.375rem">${line.replace(/^\d+\. /, "")}</li>`)
        .join("");
      return `<ol style="list-style:decimal;padding-left:1.5rem;margin:1rem 0">${items}</ol>`;
    }
  );

  // Paragraphs - wrap remaining lines
  html = html
    .split("\n\n")
    .map((block) => {
      const trimmed = block.trim();
      if (!trimmed) return "";
      if (
        trimmed.startsWith("<h") ||
        trimmed.startsWith("<ul") ||
        trimmed.startsWith("<ol") ||
        trimmed.startsWith("<div") ||
        trimmed.startsWith("<table")
      ) {
        return trimmed;
      }
      return `<p style="margin-bottom:1.25rem;line-height:1.75;color:#D4D4D8">${trimmed}</p>`;
    })
    .join("\n");

  return html;
}

export function ArticleBody({ content }: { content: string }) {
  const html = useMemo(() => parseMarkdown(content), [content]);
  return (
    <div
      className="article-content"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
