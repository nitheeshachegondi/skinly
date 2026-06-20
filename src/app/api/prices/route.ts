import { NextResponse } from "next/server";
import { getAllLivePrices } from "@/lib/priceEngine";

export async function GET() {
  const prices = getAllLivePrices();
  return NextResponse.json({ prices });
}
