import { NextRequest, NextResponse } from "next/server";

function escapeSheetFormula(value: unknown): unknown {
  if (typeof value !== "string") return value;
  const trimmed = value.trim();
  if (/^[=+\-@\t\r]/.test(trimmed)) {
    return `'${trimmed}`;
  }
  return trimmed;
}

export async function POST(request: NextRequest) {
  const webhookUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL;
  if (!webhookUrl) {
    return NextResponse.json(
      { ok: false, error: "GOOGLE_SHEETS_WEBHOOK_URL is not configured" },
      { status: 500 }
    );
  }

  try {
    const body = await request.json();
    const payload: Record<string, unknown> = {
      timestamp: new Date().toISOString(),
      ...body,
    };

    // Prevent Google Sheets from treating "+91 ..." phone numbers as formulas (#ERROR!)
    if (payload.phone !== undefined) payload.phone = escapeSheetFormula(payload.phone);
    if (payload.mobile !== undefined) payload.mobile = escapeSheetFormula(payload.mobile);

    const res = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      redirect: "follow",
    });

    if (!res.ok) {
      return NextResponse.json(
        { ok: false, status: res.status },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    return NextResponse.json(
      { ok: false, error: error instanceof Error ? error.message : "Failed to forward inquiry" },
      { status: 500 }
    );
  }
}
