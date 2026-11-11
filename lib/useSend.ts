// lib/useSend.ts
import { Resend } from "resend";

// Created on first use so builds without RESEND_APIKEY don't crash at import time.
let resend: Resend | null = null;
function client() {
  if (!resend) resend = new Resend(process.env.RESEND_APIKEY);
  return resend;
}

export async function useSend({
  to,
  subject,
  html,
  replyTo,
}: {
  to: string;
  subject: string;
  html: string;
  replyTo?: string;
}) {
  return await client().emails.send({
    from: process.env.RESEND_FROM_EMAIL || "onboarding@resend.dev",
    to,
    subject,
    html,
    ...(replyTo ? { replyTo } : {}),
  });
}
