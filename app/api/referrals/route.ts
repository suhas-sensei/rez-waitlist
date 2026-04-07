import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const wallet = req.nextUrl.searchParams.get("wallet");
  if (!wallet) {
    return NextResponse.json({ referrals: [] });
  }

  const sheetdbUrl = process.env.SHEETDB_API_URL;
  if (!sheetdbUrl) {
    return NextResponse.json({ referrals: [] });
  }

  const res = await fetch(`${sheetdbUrl}/search?referred_by=${wallet}`);
  if (!res.ok) {
    return NextResponse.json({ referrals: [] });
  }

  const data = await res.json();
  const referrals = data.map((row: { wallet: string }) => row.wallet);

  return NextResponse.json({ referrals });
}
