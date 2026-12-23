import nodemailer, { type Transporter } from "nodemailer";
import type { Lead, SiteId } from "./types";

/**
 * E-mail for new leads, sent over SMTP (Gmail app password).
 *
 * Each website has its own mailbox, so alerts and confirmations come from the right brand:
 *   infinite → SMTP_INFINITE_USER / SMTP_INFINITE_PASS
 *   nirghos  → SMTP_NIRGHOS_USER  / SMTP_NIRGHOS_PASS
 * Infinity3 sends its own e-mails from its own server, so the hub never mails for it.
 *
 * Per lead: (1) an alert to the team (Reply-To = the visitor), (2) a confirmation to the visitor
 * (turn off with MAIL_CONFIRMATIONS=false). A mail failure is only logged; the lead is already saved.
 */

interface Brand {
  name: string;
  color: string;
  site: string;
  phone: string;
  envKey: "INFINITE" | "NIRGHOS";
}

const BRANDS: Partial<Record<SiteId, Brand>> = {
  infinite: { name: "Infinite Soft Tech", color: "#2b44ff", site: "https://infinitesofttech.com", phone: "+91 94092 59294", envKey: "INFINITE" },
  nirghos: { name: "NIRGHOS ERP", color: "#4f46e5", site: "https://www.nirghos.com", phone: "+91 94092 59294", envKey: "NIRGHOS" },
};

const transports = new Map<string, Transporter>();

function config(brand: Brand) {
  const user = process.env[`SMTP_${brand.envKey}_USER`]?.trim();
  const pass = process.env[`SMTP_${brand.envKey}_PASS`]?.replace(/\s+/g, "");
  if (!user || !pass) return null;
  return { user, pass };
}

function transport(brand: Brand, user: string, pass: string) {
  let t = transports.get(user);
  if (!t) {
    const port = Number(process.env.SMTP_PORT ?? 465);
    t = nodemailer.createTransport({
      host: process.env.SMTP_HOST || "smtp.gmail.com",
      port,
      secure: port === 465,
      auth: { user, pass },
    });
    transports.set(user, t);
  }
  return t;
}

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const oneLine = (s: string) => s.replace(/[\r\n]+/g, " ").trim().slice(0, 150);
const csv = (v: string | undefined) => (v ?? "").split(",").map((s) => s.trim()).filter(Boolean);

const LABELS: Record<string, string> = {
  company: "Company", service: "Service", projectType: "Project type", message: "Message",
  college: "College", course: "Course", year: "Year", program: "Program", duration: "Duration", mode: "Mode", profileLink: "Resume / profile",
  business: "Business", industry: "Business type", product: "ERP product", stores: "Stores", preferredDate: "Preferred demo date", city: "City",
};
const TYPE_LABEL: Record<string, string> = { contact: "Contact enquiry", quote: "Quote request", internship: "Internship application", demo: "ERP demo request" };

function shell(brand: Brand, title: string, body: string) {
  return `<!doctype html><html><body style="margin:0;background:#f4f5f7;font-family:'Segoe UI',Helvetica,Arial,sans-serif;color:#111">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:24px 12px">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#fff;border-radius:14px;overflow:hidden;border:1px solid #e5e7eb">
<tr><td style="background:${brand.color};padding:22px 28px;color:#fff;font-size:20px;font-weight:700">${esc(brand.name)}</td></tr>
<tr><td style="padding:28px"><h1 style="margin:0 0 14px;font-size:20px">${esc(title)}</h1>${body}</td></tr>
<tr><td style="padding:16px 28px;background:#fafafa;color:#6b7280;font-size:12px">${esc(brand.name)} · ${esc(brand.phone)} · <a href="${brand.site}" style="color:${brand.color}">${brand.site.replace("https://", "")}</a></td></tr>
</table></td></tr></table></body></html>`;
}

function rowsHtml(rows: [string, string][]) {
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #e5e7eb;border-radius:10px">${rows
    .filter(([, v]) => v)
    .map(([k, v]) => `<tr><td style="padding:9px 14px;font-weight:600;width:150px;vertical-align:top;border-bottom:1px solid #f0f0f0;color:#374151">${esc(k)}</td><td style="padding:9px 14px;white-space:pre-wrap;border-bottom:1px solid #f0f0f0">${esc(v)}</td></tr>`)
    .join("")}</table>`;
}

/** Sends the team alert and the visitor confirmation. Never throws. */
export async function sendLeadEmails(lead: Lead) {
  const brand = BRANDS[lead.site];
  if (!brand) return;
  const cfg = config(brand);
  if (!cfg) return;
  try {
    const t = transport(brand, cfg.user, cfg.pass);
    const from = `"${brand.name}" <${cfg.user}>`;
    const to = csv(process.env[`MAIL_NOTIFY_${brand.envKey}`]).length ? csv(process.env[`MAIL_NOTIFY_${brand.envKey}`]) : [cfg.user];
    const kind = TYPE_LABEL[lead.type] ?? "Enquiry";

    const rows: [string, string][] = [
      ["Name", lead.name],
      ["Phone", lead.phone],
      ["E-mail", lead.email],
      ...Object.entries(lead.data).map(([k, v]) => [LABELS[k] ?? k, v] as [string, string]),
      ["Submitted from", lead.source ?? ""],
    ];
    const wa = `https://wa.me/${lead.phone.replace(/\D/g, "").replace(/^0+/, "").replace(/^(\d{10})$/, "91$1")}`;
    const alert = shell(
      brand,
      `New ${kind.toLowerCase()}`,
      `${rowsHtml(rows)}<p style="margin:18px 0 0"><a href="tel:${esc(lead.phone)}" style="color:${brand.color}">Call</a> · <a href="${wa}" style="color:${brand.color}">WhatsApp</a> · <a href="https://infinitesofttech.com/admin/leads" style="color:${brand.color}">Open in admin</a></p>`,
    );
    await t.sendMail({
      from,
      to,
      replyTo: `"${oneLine(lead.name)}" <${lead.email}>`,
      subject: `[${brand.name}] New ${kind.toLowerCase()} from ${oneLine(lead.name)}`,
      html: alert,
    });

    if (process.env.MAIL_CONFIRMATIONS !== "false") {
      const first = oneLine(lead.name).split(" ")[0];
      const what =
        lead.type === "demo" ? "your ERP demo request" : lead.type === "internship" ? "your internship application" : lead.type === "quote" ? "your quote request" : "your message";
      const confirm = shell(
        brand,
        `Thank you, ${first}!`,
        `<p style="line-height:1.6;margin:0 0 14px">We have received ${what}. Our team will contact you within 24 hours on working days (Mon–Sat).</p>
<p style="margin:0 0 8px;font-weight:600">What you sent us</p>${rowsHtml(rows.filter(([k]) => k !== "Submitted from"))}
<p style="line-height:1.6;margin:18px 0 0">In a hurry? Call or WhatsApp us on <b>${esc(brand.phone)}</b>.</p>`,
      );
      await t.sendMail({ from, to: lead.email, replyTo: to[0], subject: `We received ${what} – ${brand.name}`, html: confirm });
    }
  } catch (err) {
    console.error("[mail] could not send lead e-mails", err);
  }
}
