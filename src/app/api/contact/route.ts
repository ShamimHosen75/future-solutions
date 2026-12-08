import { NextResponse } from "next/server";

const isEmail = (v: unknown): v is string => typeof v === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());
const text = (v: unknown, max = 5000) => (typeof v === "string" ? v.trim().slice(0, max) : "");

/**
 * Receives the contact block's quick-brief form (name, phone, email, message).
 * TODO: deliver the lead (email via Resend, a CRM, or a database) once the provider is chosen.
 */
export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request" }, { status: 400 });
  }

  // Honeypot filled: pretend success so bots learn nothing.
  if (text(body.company_website)) return NextResponse.json({ ok: true });

  const lead = {
    email: body.email,
    name: text(body.name, 120),
    phone: text(body.phone, 40),
    message: text(body.message),
    needs: Array.isArray(body.needs) ? body.needs.filter((n): n is string => typeof n === "string").slice(0, 10) : [],
    plan: text(body.plan, 60),
  };

  if (!isEmail(lead.email) || lead.name.length < 2 || lead.phone.replace(/\D/g, "").length < 7 || lead.message.length < 10) {
    return NextResponse.json({ ok: false, error: "Missing or invalid fields" }, { status: 422 });
  }

  console.info("[contact] new brief", { name: lead.name, needs: lead.needs, plan: lead.plan || undefined });
  return NextResponse.json({ ok: true });
}
