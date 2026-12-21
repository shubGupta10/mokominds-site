import { Resend } from "resend";
import { type ContactFormValues, validateContactFields } from "@/lib/contact";
import { buildContactEmailHtml, buildContactEmailText } from "@/lib/email/contact-template";

interface ContactRequestBody extends Partial<ContactFormValues> {
  turnstileToken?: string;
}

async function verifyTurnstile(token: string, secret: string): Promise<boolean> {
  const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ secret, response: token }),
  });

  if (!res.ok) return false;
  const data = (await res.json()) as { success?: boolean };
  return data.success === true;
}

export async function POST(req: Request) {
  let body: ContactRequestBody;
  try {
    body = (await req.json()) as ContactRequestBody;
  } catch {
    return Response.json({ error: "Invalid request body." }, { status: 400 });
  }

  const secretKey = process.env.TURNSTILE_SECRET_KEY;
  if (!secretKey) {
    return Response.json(
      { error: "Verification service is not configured." },
      { status: 500 }
    );
  }

  const token = typeof body?.turnstileToken === "string" ? body.turnstileToken.trim() : "";
  if (!token) {
    return Response.json(
      { error: "Please complete the verification check." },
      { status: 403 }
    );
  }

  try {
    const validToken = await verifyTurnstile(token, secretKey);
    if (!validToken) {
      return Response.json(
        { error: "Verification failed. Please try again." },
        { status: 403 }
      );
    }
  } catch {
    return Response.json(
      { error: "Could not verify request. Please try again." },
      { status: 502 }
    );
  }

  const { values, errors } = validateContactFields(body ?? {});
  if (Object.keys(errors).length > 0) {
    return Response.json(
      { error: "Please check the highlighted fields.", fieldErrors: errors },
      { status: 400 }
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return Response.json(
      { error: "Email service is not configured." },
      { status: 500 }
    );
  }

  try {
    const resend = new Resend(apiKey);
    const { data, error } = await resend.emails.send({
      from: process.env.CONTACT_FROM_EMAIL || "Moko Minds <onboarding@resend.dev>",
      to: [process.env.CONTACT_TO_EMAIL || "info@mokominds.com"],
      replyTo: values.email,
      subject: `New contact inquiry: ${values.interest} — ${values.name}`,
      html: buildContactEmailHtml(values),
      text: buildContactEmailText(values),
    });

    if (error) {
      return Response.json(
        { error: "Could not send message. Please try again." },
        { status: 500 }
      );
    }

    return Response.json({ ok: true, id: data?.id });
  } catch {
    return Response.json(
      { error: "Could not send message. Please try again." },
      { status: 500 }
    );
  }
}
