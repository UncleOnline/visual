import { site, routes } from "@/lib/site";

export const dynamic = "force-static";

export function GET() {
  const body = `# ${site.name}

> ${site.description}

This site is a learning sandbox that demonstrates, by example, how React,
Next.js, Tailwind CSS, and TypeScript fit together — and how to make the
resulting site readable by LLM-powered search (ChatGPT Search, Perplexity,
Google's AI Overview).

## Key pages
${routes.map((r) => `- ${site.url}${r.path} — ${r.title}`).join("\n")}

## Notable routes
- ${site.url}/robots.txt
- ${site.url}/sitemap.xml

## About
Author: ${site.author}
Published: ${site.publishedAt}
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
