import { type NextRequest, NextResponse } from "next/server";

const contactEmail = process.env.CONTACT_EMAIL?.trim();
const resendApiKey = process.env.RESEND_API_KEY?.trim();

const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_REQUESTS = 3;
const recentRequests = new Map<string, number[]>();

function sanitizeText(value: string): string {
  return value.replace(/[<>]/g, "").trim();
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0].trim();
  }

  return request.headers.get("x-real-ip") || "unknown";
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = recentRequests.get(ip) || [];
  const filtered = timestamps.filter((timestamp) => now - timestamp < RATE_LIMIT_WINDOW_MS);

  if (filtered.length >= RATE_LIMIT_MAX_REQUESTS) {
    recentRequests.set(ip, filtered);
    return true;
  }

  filtered.push(now);
  recentRequests.set(ip, filtered);
  return false;
}

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const name = sanitizeText(String(formData.get("name") || ""));
    const email = sanitizeText(String(formData.get("email") || ""));
    const message = sanitizeText(String(formData.get("message") || ""));
    const subject = sanitizeText(String(formData.get("subject") || "New portfolio contact message"));
    const honeypot = sanitizeText(String(formData.get("website") || ""));
    const ip = getClientIp(request);

    if (honeypot) {
      return NextResponse.json({ error: "Spam detected." }, { status: 400 });
    }

    if (!name || !email || !message) {
      return NextResponse.json({ error: "Name, email, and message are required." }, { status: 400 });
    }

    if (!isValidEmail(email)) {
      return NextResponse.json({ error: "Please provide a valid email address." }, { status: 400 });
    }

    if (name.length > 80 || email.length > 160 || message.length > 2000) {
      return NextResponse.json({ error: "One or more fields exceed the allowed length." }, { status: 400 });
    }

    if (isRateLimited(ip)) {
      return NextResponse.json({ error: "Too many messages sent. Please try again later." }, { status: 429 });
    }

    if (!contactEmail || !resendApiKey) {
      return NextResponse.json({ error: "Email service is not configured." }, { status: 503 });
    }

    const timestamp = new Date().toISOString();

    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "Portfolio Contact <onboarding@resend.dev>",
        to: [contactEmail],
        reply_to: email,
        subject: subject || "New portfolio contact message",
        html: `
          <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #111827;">
            <h2 style="margin-bottom: 12px;">New portfolio contact message</h2>
            <p><strong>Name:</strong> ${escapeHtml(name)}</p>
            <p><strong>Email:</strong> ${escapeHtml(email)}</p>
            <p><strong>Subject:</strong> ${escapeHtml(subject)}</p>
            <p><strong>Timestamp:</strong> ${escapeHtml(timestamp)}</p>
            <p><strong>IP Address:</strong> ${escapeHtml(ip)}</p>
            <div style="margin-top: 16px; padding: 16px; border-radius: 12px; background: #f8f5f2;">
              <p style="margin: 0; white-space: pre-wrap;">${escapeHtml(message)}</p>
            </div>
          </div>
        `,
      }),
    });

    if (!response.ok) {
      const errorPayload = (await response.json().catch(() => null)) as { message?: string; error?: string } | null;
      const errorMessage = errorPayload?.message || errorPayload?.error || "Failed to send message.";
      console.error("Contact form delivery failed", { errorMessage, status: response.status, contactEmail });
      return NextResponse.json({ error: `Email delivery failed: ${errorMessage}` }, { status: 502 });
    }

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error) {
    console.error("Contact form submission error", error);
    return NextResponse.json({ error: "Unable to process your request right now." }, { status: 500 });
  }
}
