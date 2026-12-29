import { NextResponse } from "next/server";
import { readDb } from "@/lib/db";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const code = String(body.code || "").trim().toUpperCase();
    const subtotal = Number(body.subtotal || 0);
    const db = readDb();

    const offer = db.offers.find((o) => o.code === code && o.active);
    if (!offer) {
      return NextResponse.json(
        { valid: false, error: "Invalid or inactive promo code." },
        { status: 404 }
      );
    }
    if (subtotal < offer.minOrderValue) {
      return NextResponse.json(
        {
          valid: false,
          error: `Minimum order value for ${offer.code} is ₹${offer.minOrderValue}.`,
        },
        { status: 400 }
      );
    }
    if (offer.usageCount >= offer.usageLimit) {
      return NextResponse.json(
        { valid: false, error: "This offer has reached its usage limit." },
        { status: 400 }
      );
    }

    const discount =
      offer.type === "percentage"
        ? offer.maxDiscount
          ? Math.min(Math.round((subtotal * offer.value) / 100), offer.maxDiscount)
          : Math.round((subtotal * offer.value) / 100)
        : offer.value;

    return NextResponse.json({
      valid: true,
      code: offer.code,
      title: offer.title,
      discount,
    });
  } catch {
    return NextResponse.json({ valid: false, error: "Invalid request." }, { status: 400 });
  }
}
