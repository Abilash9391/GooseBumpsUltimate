export const dynamic = "force-dynamic";

import { NextResponse } from "next/server";
import { z } from "zod";
import { useSend as sendEmail } from "@/lib/useSend";
import { CONTACT_EMAIL } from "@/lib/site";

const newsletterSchema = z.object({
  email: z.string().trim().email().max(254),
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

  const parsed = newsletterSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Please enter a valid email address." },
      { status: 400 }
    );
  }

  const { email } = parsed.data;

  try {
    // No mailing list yet: notify the club so they can add the subscriber.
    const notify = await sendEmail({
      to: CONTACT_EMAIL,
      replyTo: email,
      subject: "New newsletter signup",
      html: `
        <div style="font-family: Arial; padding: 20px;">
          <h2>New Newsletter Signup</h2>
          <p><b>Email:</b> ${escapeHtml(email)}</p>
        </div>
      `,
    });
    if (notify.error) throw notify.error;

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Newsletter signup email failed:", error);
    return NextResponse.json(
      { error: "Couldn't subscribe right now. Please try again later." },
      { status: 500 }
    );
  }
}
