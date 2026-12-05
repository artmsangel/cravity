import { FreshContext } from "$fresh/server.ts";

const redirects: Record<string, string> = {
  github: "https://github.com/artmsangel/cravity",
  twitter: "https://x.com/artmsangel",
  wiki: "https://kpop.fandom.com/wiki/CRAVITY",
  heardle: "https://cravity-heardle.onrender.com/",
};

export function handler(_req: Request, ctx: FreshContext): Response {
  const linkName = ctx.params.linkName;

  if (linkName && redirects[linkName]) { // 302 Found (temporary redirect not cached)
    return Response.redirect(redirects[linkName], 302);
  }

  // Redirects to existing 404 page
  throw new Deno.errors.NotFound();
}
