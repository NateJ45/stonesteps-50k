// Safe to edit by hand
// =============================================================================
// /runners.json: the lookup list behind "Find a runner" (RunnerSearch.astro)
// =============================================================================
// One small row per runner who has a finish on file: name, slug, finish count.
// Prerendered, so it is a static file rebuilt with every deploy, and the search
// box fetches it only when someone focuses the field, so no page pays for it up
// front.
//
// NOT A DIRECTORY. The runner pages are noindex (see src/pages/runners/[slug].astro
// for why), and this file carries nothing those pages and the public results
// tables do not already show: no city, no age, no times. The robots header in
// public/_headers keeps it out of search engines too.
//
// Short keys (n, s, c) because the list runs to thousands of rows.
// =============================================================================

import type { APIRoute } from 'astro';
import { getRunnerIndex } from '@/lib/queries';

export const prerender = true;

type Row = { name?: string | null; slug?: string | null; n?: number | null };

export const GET: APIRoute = async () => {
  const rows = (await getRunnerIndex()) as Row[];
  const list = rows
    .filter((r): r is Row & { name: string; slug: string } => Boolean(r.name && r.slug))
    .map((r) => ({ n: r.name, s: r.slug, c: r.n ?? 0 }));
  return new Response(JSON.stringify(list), {
    headers: { 'Content-Type': 'application/json' },
  });
};
