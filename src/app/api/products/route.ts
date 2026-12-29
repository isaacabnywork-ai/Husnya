import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { readDb, updateDb } from "@/lib/db";
import type { InventoryItem } from "@/lib/types";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category");
  const db = readDb();
  let items = db.products;
  if (category && category !== "all") {
    items = items.filter((p) => p.category === category);
  }
  return NextResponse.json({ products: items });
}

export async function POST(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const body = await request.json();
    const name = String(body.name || "").trim();
    if (!name) {
      return NextResponse.json({ error: "Product name is required." }, { status: 400 });
    }
    const price = Number(body.price || 0);
    const stock = Math.max(0, Number(body.stock ?? 10));
    const slug =
      String(body.slug || "")
        .trim()
        .toLowerCase() ||
      name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");

    const newItem: InventoryItem = {
      id: `hus-${Date.now()}`,
      slug,
      sku: String(body.sku || `HUS-${Math.floor(200 + Math.random() * 799)}`),
      petpoojaItemId: String(
        body.petpoojaItemId || `PP-ITEM-${Math.floor(2000 + Math.random() * 7999)}`
      ),
      name,
      subtitle: String(body.subtitle || "Handcrafted Lucknowi Piece"),
      category: body.category || "chikankari-kurtis",
      categoryLabel: String(body.categoryLabel || "Chikankari Kurtis"),
      price,
      originalPrice: body.originalPrice ? Number(body.originalPrice) : undefined,
      badge: body.badge || undefined,
      rating: 4.9,
      reviewsCount: 1,
      images: [String(body.image || "/images/husnya/hero-3.jpg")],
      sizes: Array.isArray(body.sizes) && body.sizes.length > 0 ? body.sizes : ["S", "M", "L", "XL"],
      colors: [{ name: "Signature Shade", hex: "#c99738" }],
      fabric: String(body.fabric || "Pure Cotton Mulmul"),
      embroidery: String(body.embroidery || "Handcrafted Lucknowi Chikankari"),
      occasion: String(body.occasion || "Festive & Everyday Wear"),
      description: String(body.description || "Handcrafted with love by Husnya artisans."),
      details: ["Authentic hand embroidery", "Comfort tailored fit"],
      care: ["Gentle cold hand wash", "Dry in shade"],
      inStock: stock > 0,
      stock,
      lowStockThreshold: Number(body.lowStockThreshold ?? 8),
      costPrice: Number(body.costPrice ?? Math.round(price * 0.48)),
      status: stock === 0 ? "out_of_stock" : body.status || "active",
      featured: Boolean(body.featured),
      updatedAt: new Date().toISOString(),
    };

    updateDb((db) => {
      db.products.unshift(newItem);
    });

    return NextResponse.json({ product: newItem }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid product payload." }, { status: 400 });
  }
}

export async function PATCH(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const body = await request.json();
    const id = String(body.id || "");
    if (!id) {
      return NextResponse.json({ error: "Product ID is required." }, { status: 400 });
    }

    const updated = updateDb((db) => {
      const idx = db.products.findIndex((p) => p.id === id);
      if (idx === -1) return null;
      const existing = db.products[idx];
      const nextStock =
        body.stock !== undefined ? Math.max(0, Number(body.stock)) : existing.stock;
      const nextItem: InventoryItem = {
        ...existing,
        ...body,
        stock: nextStock,
        inStock: nextStock > 0,
        status:
          body.status ||
          (nextStock === 0 ? "out_of_stock" : existing.status === "out_of_stock" ? "active" : existing.status),
        updatedAt: new Date().toISOString(),
      };
      db.products[idx] = nextItem;
      return nextItem;
    });

    if (!updated) {
      return NextResponse.json({ error: "Product not found." }, { status: 404 });
    }
    return NextResponse.json({ product: updated });
  } catch {
    return NextResponse.json({ error: "Invalid update payload." }, { status: 400 });
  }
}

export async function DELETE(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "Product ID is required." }, { status: 400 });
  }
  updateDb((db) => {
    db.products = db.products.filter((p) => p.id !== id);
  });
  return NextResponse.json({ success: true });
}
