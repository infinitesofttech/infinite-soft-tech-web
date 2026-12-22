import { IntakeError, ingestLead, throttled } from "@/lib/lead-intake";
import type { SiteId } from "@/lib/types";

/**
 * Central lead intake for the sister websites (Infinity3 Technology, Nirghos ERP).
 * Each site is identified by its origin and, for server-to-server calls, a shared key
 * (HUB_KEY_INFINITY3 / HUB_KEY_NIRGHOS). Leads then appear in this site's admin panel.
 */

const DEFAULT_ORIGINS: Record<SiteId, string[]> = {
  infinite: ["https://infinitesofttech.com", "https://www.infinitesofttech.com"],
  infinity3: ["https://infinity3technology.com", "https://www.infinity3technology.com"],
  nirghos: ["https://nirghos.com", "https://www.nirghos.com"],
};

function originSite(origin: string): SiteId | null {
  const extra = (process.env.HUB_ALLOWED_ORIGINS ?? "")
    .split(",")
    .map((s) => s.trim().replace(/\/$/, ""))
    .filter(Boolean); // optional extra origins, written as "site=https://host"
  for (const [site, list] of Object.entries(DEFAULT_ORIGINS) as [SiteId, string[]][]) {
    if (list.includes(origin)) return site;
  }
  for (const e of extra) {
    const [site, url] = e.split("=");
    if (url === origin && (site === "infinity3" || site === "nirghos" || site === "infinite")) return site;
  }
  if (process.env.NODE_ENV !== "production" && /^http:\/\/localhost:\d+$/.test(origin)) return "nirghos"; // dev only
  return null;
}

function keySite(request: Request): SiteId | null {
  const key = request.headers.get("x-hub-key");
  if (!key) return null;
  if (process.env.HUB_KEY_INFINITY3 && key === process.env.HUB_KEY_INFINITY3) return "infinity3";
  if (process.env.HUB_KEY_NIRGHOS && key === process.env.HUB_KEY_NIRGHOS) return "nirghos";
  return null;
}

function cors(origin: string | null): HeadersInit {
  return origin
    ? { "Access-Control-Allow-Origin": origin, "Access-Control-Allow-Methods": "POST, OPTIONS", "Access-Control-Allow-Headers": "Content-Type, X-Hub-Key", Vary: "Origin" }
    : {};
}

export async function OPTIONS(request: Request) {
  const origin = request.headers.get("origin");
  return new Response(null, { status: origin && originSite(origin) ? 204 : 403, headers: cors(origin && originSite(origin) ? origin : null) });
}

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  const site = keySite(request) ?? (origin ? originSite(origin) : null);
  const headers = cors(origin && originSite(origin) ? origin : null);
  if (!site) return Response.json({ error: "Not allowed." }, { status: 403, headers });

  const ip = request.headers.get("x-nf-client-connection-ip") || request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (throttled(`${site}:${ip}`)) return Response.json({ error: "Too many requests. Please try again later." }, { status: 429, headers });

  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
  if (!body) return Response.json({ error: "Invalid request." }, { status: 400, headers });
  try {
    return Response.json(await ingestLead(body, site), { headers });
  } catch (err) {
    if (err instanceof IntakeError) return Response.json({ error: err.message }, { status: err.status, headers });
    throw err;
  }
}
