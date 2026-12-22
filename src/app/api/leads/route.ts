import { IntakeError, ingestLead } from "@/lib/lead-intake";

/** Lead form of this website (Infinite Soft Tech). */
export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
  if (!body) return Response.json({ error: "Invalid request." }, { status: 400 });
  try {
    return Response.json(await ingestLead(body, "infinite"));
  } catch (err) {
    if (err instanceof IntakeError) return Response.json({ error: err.message }, { status: err.status });
    throw err;
  }
}
