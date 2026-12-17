import { NextResponse } from "next/server";
https://github.com/nirmalceo722/DUMLN/tree/main/app/app
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, service, message, company_website } = body ?? {};

    // Honeypot field: silently accept bot submissions without sending mail.
    if (company_website) return NextResponse.json({ ok: true });

    if (
      typeof name !== "string" || name.trim().length < 2 ||
      typeof email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      typeof service !== "string" || !service.trim() ||
      typeof message !== "string" || message.trim().length < 10
    ) {
      return NextResponse.json({ error: "Please complete all required fields with valid details." }, { status: 400 });
    }

    const apiKey = process.env.RESEND_API_KEY;
    const to = process.env.CONTACT_TO;

    if (!apiKey || !to) {
      return NextResponse.json(
        { error: "The contact form is not connected yet. Please email hello@dumln.com or try again later." },
        { status: 503 }
      );
    }

    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "DUMLN Website <onboarding@resend.dev>",
        to: [to],
        reply_to: email,
        subject: `New DUMLN enquiry — ${service}`,
        text: `Name: ${name}\nEmail: ${email}\nService: ${service}\n\nMessage:\n${message}`,
      }),
    });

    if (!response.ok) {
      return NextResponse.json({ error: "We couldn't send your enquiry right now. Please email us directly." }, { status: 502 });
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Invalid request. Please try again." }, { status: 400 });
  }
}
