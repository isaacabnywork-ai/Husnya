import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { readDb, updateDb } from "@/lib/db";
import type { CustomerRecord } from "@/lib/types";

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const db = readDb();
  return NextResponse.json({ customers: db.customers });
}

export async function POST(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const body = await request.json();
    const name = String(body.name || "").trim();
    const email = String(body.email || "").trim().toLowerCase();
    if (!name || !email) {
      return NextResponse.json({ error: "Name and email are required." }, { status: 400 });
    }
    const now = new Date().toISOString();
    const customer: CustomerRecord = {
      id: `cust-${Date.now()}`,
      name,
      email,
      phone: String(body.phone || ""),
      city: String(body.city || ""),
      state: String(body.state || "Uttar Pradesh"),
      ordersCount: 0,
      totalSpent: 0,
      segment: body.segment || "New",
      notes: String(body.notes || ""),
      lastOrderAt: now,
      createdAt: now,
    };
    updateDb((db) => {
      db.customers.unshift(customer);
    });
    return NextResponse.json({ customer }, { status: 201 });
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
      const idx = db.customers.findIndex((c) => c.id === body.id);
      if (idx === -1) return null;
      db.customers[idx] = { ...db.customers[idx], ...body };
      return db.customers[idx];
    });
    if (!updated) return NextResponse.json({ error: "Not found." }, { status: 404 });
    return NextResponse.json({ customer: updated });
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
    db.customers = db.customers.filter((c) => c.id !== id);
  });
  return NextResponse.json({ success: true });
}
