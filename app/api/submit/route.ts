import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { wallet, twitter, discord, telegram, volume, cex, dex, referral, referred_by } = body;

  const sheetdbUrl = process.env.SHEETDB_API_URL;
  if (!sheetdbUrl) {
    return NextResponse.json({ error: "SheetDB URL not configured" }, { status: 500 });
  }

  const res = await fetch(sheetdbUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      data: [{ wallet, twitter, discord, telegram, volume, cex, dex, referral, referred_by: referred_by || "", submitted_at: new Date().toISOString() }],
    }),
  });

  if (!res.ok) {
    return NextResponse.json({ error: "Failed to submit" }, { status: 500 });
  }

  return NextResponse.json({ success: true });
}
