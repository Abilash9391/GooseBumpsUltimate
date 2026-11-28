export const dynamic = "force-dynamic";

import { NextResponse } from "next/server";
import { z } from "zod";
import { useSend as sendEmail } from "@/lib/useSend";
import { contactCategories } from "@/data/contacts";

const contactSchema = z.object({
  firstName: z.string().trim().min(1).max(100),
  lastName: z.string().trim().max(100).optional().default(""),
  email: z.string().trim().email().max(254),
  phone: z.string().trim().max(40).optional().nullable(),
  subject: z.string().trim().min(1).max(200),
  message: z.string().trim().min(1).max(5000),
  category: z.string(),
});

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Required fields missing" }, { status: 400 });
  }

  const { firstName, lastName, email, phone, subject, message, category } = parsed.data;

  // Recipient comes only from the server-side list, never from the request.
  const recipient = contactCategories.find((c) => c.id === category);
  if (!recipient) {
    return NextResponse.json({ error: "Unknown enquiry type" }, { status: 400 });
  }

  const safe = {
    name: escapeHtml(`${firstName} ${lastName}`.trim()),
    email: escapeHtml(email),
    phone: escapeHtml(phone || "N/A"),
    subject: escapeHtml(subject),
    message: escapeHtml(message).replace(/\n/g, "<br/>"),
    category: escapeHtml(recipient.title),
  };

  try {
    // Notify the club
    const notify = await sendEmail({
      to: recipient.email,
      replyTo: email,
      subject: `[${recipient.title}] ${subject.replace(/[\r\n]+/g, " ")}`,
      html: `
        <div style="font-family: Arial; padding: 20px;">
          <h2>New Contact Message</h2>
          <p><b>Enquiry:</b> ${safe.category}</p>
          <p><b>Name:</b> ${safe.name}</p>
          <p><b>Email:</b> ${safe.email}</p>
          <p><b>Phone:</b> ${safe.phone}</p>
          <p><b>Subject:</b> ${safe.subject}</p>
          <hr/>
          <p>${safe.message}</p>
        </div>
      `,
    });
    if (notify.error) throw notify.error;

    // Auto reply (best effort: the club already has the message)
    const reply = await sendEmail({
      to: email,
      replyTo: recipient.email,
      subject: "We received your message",
      html: `
        <div style="font-family: Arial; padding: 20px;">
          <h2>Thanks ${escapeHtml(firstName)}!</h2>
          <p>We received your message and will get back to you soon.</p>
        </div>
      `,
    });
    if (reply.error) console.error("Contact auto-reply failed:", reply.error);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Contact email failed:", error);
    return NextResponse.json({ error: "Email failed to send" }, { status: 500 });
  }
}
