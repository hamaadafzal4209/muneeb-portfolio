import { profile } from "@/lib/content";

const fail = (error: string, status: number) => Response.json({ ok: false, error }, { status });

/** Emails the contact form through Resend (https://resend.com). See README.md for setup. */
export async function POST(request: Request) {
  const input = await request.json().catch(() => null);
  if (!input || typeof input !== "object") return fail("Invalid request.", 400);

  const text = (key: string, max: number) => String(input[key] ?? "").trim().slice(0, max);

  // Honeypot: only bots fill this in.
  if (text("website", 200)) return Response.json({ ok: true });

  const name = text("name", 100);
  const email = text("email", 254);
  const message = text("message", 5000);
  if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return fail("Please add your name, a valid email and a message.", 400);
  }

  const { RESEND_API_KEY, CONTACT_FROM_EMAIL, CONTACT_TO_EMAIL } = process.env;
  if (!RESEND_API_KEY) return fail("The contact form is not connected to email yet.", 503);

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: CONTACT_FROM_EMAIL || "Portfolio <onboarding@resend.dev>",
      to: CONTACT_TO_EMAIL || profile.email,
      reply_to: email,
      subject: `New project brief from ${name.replace(/\s+/g, " ")}`,
      text: `Name: ${name}\nEmail: ${email}\nProject type: ${text("project-type", 100)}\nBudget: ${text("budget", 100)}\n\n${message}`,
    }),
  });

  return response.ok ? Response.json({ ok: true }) : fail("The message could not be sent.", 502);
}
