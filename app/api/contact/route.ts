import { NextResponse } from "next/server";
import { Resend } from "resend";

interface ContactPayload {
  name: string;
  phone: string;
  email: string;
  project: string;
}

function isValidPayload(body: unknown): body is ContactPayload {
  if (!body || typeof body !== "object") return false;
  const b = body as Record<string, unknown>;
  return (
    typeof b.name === "string" &&
    typeof b.phone === "string" &&
    typeof b.email === "string" &&
    typeof b.project === "string"
  );
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);

  if (!isValidPayload(body)) {
    return NextResponse.json({ error: "Invalid submission." }, { status: 400 });
  }

  const { name, phone, email, project } = body;

  let emailSent = false;
  const resendKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL;

  if (resendKey && toEmail) {
    try {
      const resend = new Resend(resendKey);
      await resend.emails.send({
        from: process.env.CONTACT_FROM_EMAIL || "4MA Construction <onboarding@resend.dev>",
        to: toEmail,
        replyTo: email,
        subject: `New consultation request — ${name}`,
        text: `Name: ${name}\nPhone: ${phone}\nEmail: ${email}\nProject type: ${project}`,
      });
      emailSent = true;
    } catch (err) {
      console.error("Resend email failed:", err);
    }
  }

  const formspreeEndpoint = process.env.FORMSPREE_ENDPOINT;
  if (formspreeEndpoint) {
    try {
      await fetch(formspreeEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ name, phone, email, project }),
      });
    } catch (err) {
      console.error("Formspree backup submission failed:", err);
    }
  }

  if (!emailSent && !formspreeEndpoint) {
    return NextResponse.json(
      { error: "Contact form is not configured yet." },
      { status: 503 }
    );
  }

  return NextResponse.json({ ok: true });
}
