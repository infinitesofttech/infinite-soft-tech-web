import { getPublished } from "@/lib/content";

/** Public feed of Nirghos ERP products. The Nirghos build downloads it (scripts/sync-hub.mjs). */
export const dynamic = "force-dynamic";

export async function GET() {
  const items = await getPublished("nirghosErps");
  return Response.json(
    { items },
    { headers: { "Access-Control-Allow-Origin": "*", "Cache-Control": "public, max-age=60, stale-while-revalidate=300" } },
  );
}
