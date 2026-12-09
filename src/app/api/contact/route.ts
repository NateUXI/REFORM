const TO = "usereformbusiness@gmail.com";
const topics = ["Question", "Bug report", "Feature suggestion", "Other"];
const clean = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  if (!body || typeof body !== "object") return Response.json({ error: "Invalid request" }, { status: 400 });

  // Honeypot: bots fill the hidden field, so pretend success.
  if (clean(body.website, 1)) return Response.json({ ok: true });

  const name = clean(body.name, 100);
  const email = clean(body.email, 200);
  const message = clean(body.message, 5000);
  const topic = topics.includes(body.topic) ? body.topic : "Other";
  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || message.length < 10) {
    return Response.json({ error: "Invalid fields" }, { status: 400 });
  }

  const key = process.env.RESEND_API_KEY;
  if (!key) return Response.json({ error: "Mail is not configured" }, { status: 500 });

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM ?? "REFORM Support <onboarding@resend.dev>",
      to: [TO],
      reply_to: email,
      subject: `[REFORM ${topic}] from ${name}`.replace(/[\r\n]+/g, " "),
      text: `Name: ${name}\nEmail: ${email}\nTopic: ${topic}\n\n${message}`,
    }),
  });
  if (!res.ok) return Response.json({ error: "Failed to send" }, { status: 502 });
  return Response.json({ ok: true });
}
