import { NextResponse } from "next/server";
import { updateDb } from "@/lib/db";

/**
 * Petpooja Real-Time Webhook Receiver
 * Set this endpoint in your Petpooja Partner Dashboard:
 *   POST https://husnya.vercel.app/api/petpooja/webhook
 * Optional header verification:
 *   x-petpooja-secret: <PETPOOJA_WEBHOOK_SECRET>
 *
 * Supported payload examples:
 *   { "event": "stock_update", "items": [{ "petpoojaItemId": "PP-ITEM-1001", "stock": 14, "price": 2890 }] }
 */
export async function POST(request: Request) {
  const configuredSecret = process.env.PETPOOJA_WEBHOOK_SECRET;
  if (configuredSecret) {
    const provided = request.headers.get("x-petpooja-secret");
    if (provided !== configuredSecret) {
      return NextResponse.json({ error: "Invalid webhook signature." }, { status: 401 });
    }
  }

  try {
    const body = await request.json();
    const items: Record<string, unknown>[] = Array.isArray(body.items) ? body.items : [];
    const now = new Date().toISOString();

    const updatedCount = updateDb((db) => {
      let updated = 0;
      const summary: string[] = [];

      for (const incoming of items) {
        const ppId = String(incoming.petpoojaItemId || incoming.itemid || "");
        const sku = String(incoming.sku || "");
        const prod = db.products.find(
          (p) => (ppId && p.petpoojaItemId === ppId) || (sku && p.sku === sku)
        );
        if (!prod) continue;

        if (incoming.stock !== undefined) {
          prod.stock = Math.max(0, Number(incoming.stock));
          prod.inStock = prod.stock > 0;
          prod.status = prod.stock === 0 ? "out_of_stock" : "active";
        }
        if (incoming.price !== undefined) {
          prod.price = Number(incoming.price);
        }
        prod.updatedAt = now;
        summary.push(`${prod.sku}→${prod.stock}`);
        updated += 1;
      }

      db.petpoojaConfig.lastSyncAt = now;
      db.petpoojaLogs.unshift({
        id: `wh-${Date.now()}`,
        type: body.event === "order" ? "webhook_order" : "webhook_stock",
        status: updated > 0 ? "success" : "partial",
        itemsUpdated: updated,
        message: `Webhook received: ${updated} inventory item(s) synced.`,
        details: summary.join(", ") || "No matching SKUs found in payload.",
        createdAt: now,
      });

      return updated;
    });

    return NextResponse.json({ success: true, itemsUpdated: updatedCount, receivedAt: now });
  } catch {
    return NextResponse.json({ error: "Invalid webhook JSON payload." }, { status: 400 });
  }
}
