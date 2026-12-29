import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { readDb, updateDb } from "@/lib/db";
import type { OfferRecord } from "@/lib/types";

export async function GET() {
  const db = readDb();
  const isAdmin = await isAdminAuthenticated();
  return NextResponse.json({
    offers: isAdmin ? db.offers : db.offers.filter((o) => o.active),
  });
}

export async function POST(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const body = await request.json();
    const code = String(body.code || "").trim().toUpperCase();
    if (!code) {
      return NextResponse.json({ error: "Promo code is required." }, { status: 400 });
    }
    const offer: OfferRecord = {
      id: `off-${Date.now()}`,
      code,
      title: String(body.title || code),
      description: String(body.description || ""),
      type: body.type === "flat" ? "flat" : "percentage",
      value: Number(body.value || 10),
      minOrderValue: Number(body.minOrderValue || 0),
      maxDiscount: body.maxDiscount ? Number(body.maxDiscount) : undefined,
      usageCount: 0,
      usageLimit: Number(body.usageLimit || 500),
      active: body.active !== false,
      expiresAt: String(body.expiresAt || "2027-12-31"),
      createdAt: new Date().toISOString(),
    };
    updateDb((db) => {
      db.offers.unshift(offer);
    });
    return NextResponse.json({ offer }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
}

export async function PATCH(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const body = await request.json();
    const updated = updateDb((db) => {
      const idx = db.offers.findIndex((o) => o.id === body.id);
      if (idx === -1) return null;
      db.offers[idx] = { ...db.offers[idx], ...body };
      return db.offers[idx];
    });
    if (!updated) return NextResponse.json({ error: "Not found." }, { status: 404 });
    return NextResponse.json({ offer: updated });
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
}

export async function DELETE(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
  updateDb((db) => {
    db.offers = db.offers.filter((o) => o.id !== id);
  });
  return NextResponse.json({ success: true });
}
