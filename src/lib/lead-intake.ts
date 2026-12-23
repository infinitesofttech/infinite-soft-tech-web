import { createLead, LEAD_TYPES, SITE_IDS } from "@/lib/leads";
import { after } from "next/server";
import { sendLeadEmails } from "@/lib/mail";
import type { LeadType, SiteId } from "@/lib/types";

/**
 * Shared validation + storage for every public lead form, whichever website sent it.
 * Used by /api/leads (this site) and /api/hub/leads (Infinity3 and Nirghos).
 */

const FIELD_LIMITS: Record<LeadType, Record<string, number>> = {
  contact: { company: 150, service: 120, projectType: 60, message: 3000 },
  quote: { company: 150, service: 120, projectType: 60, message: 3000 },
  internship: { college: 150, course: 100, year: 40, program: 120, duration: 40, mode: 60, profileLink: 300, message: 2000 },
  demo: { business: 150, industry: 120, product: 120, stores: 40, preferredDate: 40, city: 80, message: 3000 },
};
const REQUIRED: Record<LeadType, string[]> = {
  contact: ["message"],
  quote: ["message"],
  internship: ["program"],
  demo: ["industry"],
};
const LABELS: Record<string, string> = { message: "Message", college: "College", course: "Course", program: "Internship program", industry: "Business type" };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const SITE_LABEL: Record<SiteId, string> = {
  infinite: "Infinite Soft Tech",
  infinity3: "Infinity3 Technology",
  nirghos: "Nirghos ERP",
};

export class IntakeError extends Error {
  constructor(message: string, public status = 400) {
    super(message);
  }
}

function clean(value: unknown, max: number) {
  return typeof value === "string" ? value.replace(/\u0000/g, "").trim().slice(0, max) : "";
}

/** Light per-instance throttle (best effort on serverless). */
const hits = new Map<string, number[]>();
export function throttled(ip: string, limit = 8, windowMs = 10 * 60_000) {
  const now = Date.now();
  const list = (hits.get(ip) ?? []).filter((t) => now - t < windowMs);
  list.push(now);
  hits.set(ip, list);
  if (hits.size > 5000) hits.clear();
  return list.length > limit;
}

/** Validates the request body and stores the lead. Throws IntakeError for user-facing problems. */
export async function ingestLead(body: Record<string, unknown>, site: SiteId): Promise<{ ok: true }> {
  const type = body.type as LeadType;
  if (!LEAD_TYPES.includes(type)) throw new IntakeError("Invalid form type.");
  if (!SITE_IDS.includes(site)) throw new IntakeError("Unknown site.");

  // Honeypot and impossibly fast submissions are silently accepted and dropped.
  if (clean(body.website, 200) || (typeof body.elapsed === "number" && body.elapsed < 1500)) return { ok: true };

  const name = clean(body.name, 100);
  const email = clean(body.email, 150).toLowerCase();
  const phone = clean(body.phone, 20);
  if (name.length < 2) throw new IntakeError("Please enter your name.");
  if (!EMAIL_RE.test(email)) throw new IntakeError("Please enter a valid e-mail address.");
  if (phone.replace(/\D/g, "").length < 7) throw new IntakeError("Please enter a valid phone number.");

  const rawData = (body.data && typeof body.data === "object" ? body.data : {}) as Record<string, unknown>;
  const data: Record<string, string> = {};
  for (const [field, max] of Object.entries(FIELD_LIMITS[type])) {
    const v = clean(rawData[field], max);
    if (v) data[field] = v;
  }
  for (const field of REQUIRED[type]) {
    if (!data[field]) throw new IntakeError(`Please fill in: ${LABELS[field] ?? field}.`);
  }

  try {
    const lead = await createLead({ site, type, name, email, phone, data, source: clean(body.source, 200) });
    after(() => sendLeadEmails(lead)); // after the response, so the visitor is not kept waiting on SMTP
    return { ok: true };
  } catch (err) {
    console.error("[leads] failed to save", err);
    throw new IntakeError("Could not send right now. Please call or WhatsApp us.", 500);
  }
}
