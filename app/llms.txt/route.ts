import { CONTACT_EMAIL, INSTAGRAM_URL, PUBLIC_PAGES, SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

export function GET() {
  const pages = PUBLIC_PAGES.map(
    (page) => `- [${page.title}](${SITE_URL}${page.path === "/" ? "" : page.path}): ${page.description}`
  ).join("\n");

  const body = `# ${SITE_NAME}

> ${SITE_DESCRIPTION}

## Pages

${pages}

## Contact

- Email: ${CONTACT_EMAIL}
- Instagram: ${INSTAGRAM_URL}
`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
