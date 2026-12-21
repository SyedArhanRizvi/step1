import { NextResponse } from "next/server";

// Receives website enquiries and forwards them to a Google Apps Script web
// app that appends a row to the Marketing Potter enquiries Google Sheet.
// Setup: see docs/google-sheet-enquiry-setup.md
// Required environment variable (server-only, never NEXT_PUBLIC_):
//   GOOGLE_SHEET_WEBHOOK_URL=https://script.google.com/macros/s/.../exec

const MAX_LENGTH = 2000;

// Apps Script can take a few seconds on a cold start.
export const maxDuration = 30;

function clean(value) {
  return typeof value === "string" ? value.trim().slice(0, MAX_LENGTH) : "";
}

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  // Honeypot: real visitors never fill this hidden field.
  if (clean(body.companyWebsite)) {
    return NextResponse.json({ ok: true });
  }

  const enquiry = {
    timestamp: new Date().toISOString(),
    source: clean(body.source) || "website",
    name: clean(body.name),
    phone: clean(body.phone) ? `'${clean(body.phone)}` : "",
    email: clean(body.email),
    service: clean(body.service),
    message: clean(body.message),
    page: clean(body.page),
    extra: clean(body.extra),
  };

  if (!enquiry.name && !enquiry.email) {
    return NextResponse.json(
      { error: "Name or email is required" },
      { status: 400 }
    );
  }
  if (!enquiry.phone && !enquiry.email) {
    return NextResponse.json(
      { error: "Phone or email is required" },
      { status: 400 }
    );
  }

  const webhookUrl = process.env.GOOGLE_SHEET_WEBHOOK_URL;
  if (!webhookUrl) {
    console.error("GOOGLE_SHEET_WEBHOOK_URL is not configured");
    return NextResponse.json(
      { error: "Enquiry storage is not configured yet" },
      { status: 503 }
    );
  }

  try {
    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(enquiry),
      redirect: "follow",
      signal: AbortSignal.timeout(15000),
    });

    if (!response.ok) {
      throw new Error(`Google Sheet webhook returned ${response.status}`);
    }
  } catch (error) {
    console.error("Failed to save enquiry to Google Sheet", error);
    return NextResponse.json(
      { error: "Could not save enquiry" },
      { status: 502 }
    );
  }

  return NextResponse.json({ ok: true });
}
