import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { readDb, updateDb } from "@/lib/db";

// GET: return Petpooja config & sync audit logs
export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const db = readDb();
  const hasEnv = Boolean(
    process.env.PETPOOJA_API_KEY &&
      process.env.PETPOOJA_API_SECRET &&
      process.env.PETPOOJA_REST_ID
  );
  return NextResponse.json({
    config: {
      ...db.petpoojaConfig,
      connected: hasEnv,
      mode: hasEnv ? "live" : "sandbox",
      restId: process.env.PETPOOJA_REST_ID || db.petpoojaConfig.restId,
    },
    logs: db.petpoojaLogs,
  });
}

// POST: pull inventory & pricing from Petpooja API and sync into DB
export async function POST() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const apiKey = process.env.PETPOOJA_API_KEY;
  const apiSecret = process.env.PETPOOJA_API_SECRET;
  const restId = process.env.PETPOOJA_REST_ID;
  const baseUrl =
    process.env.PETPOOJA_BASE_URL ||
    "https://api.petpooja.com/V1/thirdparty/get_store_menu";

  const now = new Date().toISOString();

  // Live Petpooja API sync when credentials are configured in .env / Vercel
  if (apiKey && apiSecret && restId) {
    try {
      const response = await fetch(baseUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "app-key": apiKey,
          "app-secret": apiSecret,
        },
        body: JSON.stringify({ restID: restId }),
      });

      if (!response.ok) {
        const text = await response.text();
        updateDb((db) => {
          db.petpoojaLogs.unshift({
            id: `sync-${Date.now()}`,
            type: "pull_inventory",
            status: "failed",
            itemsUpdated: 0,
            message: `Petpooja API responded with HTTP ${response.status}`,
            details: text.slice(0, 240),
            createdAt: now,
          });
        });
        return NextResponse.json(
          { error: `Petpooja API error (${response.status}).` },
          { status: 502 }
        );
      }

      const data = await response.json();
      const items: Record<string, unknown>[] = Array.isArray(data?.items)
        ? data.items
        : [];

      const count = updateDb((db) => {
        let updated = 0;
        for (const ppItem of items) {
          const ppId = String(ppItem.itemid || ppItem.id || "");
          if (!ppId) continue;
          const match = db.products.find(
            (p) => p.petpoojaItemId === ppId || p.sku === String(ppItem.sku || "")
          );
          if (match) {
            if (ppItem.price !== undefined) match.price = Number(ppItem.price);
            if (ppItem.stock !== undefined) {
              match.stock = Math.max(0, Number(ppItem.stock));
              match.inStock = match.stock > 0;
              match.status = match.stock === 0 ? "out_of_stock" : "active";
            }
            match.updatedAt = now;
            updated += 1;
          }
        }
        db.petpoojaConfig.lastSyncAt = now;
        db.petpoojaConfig.connected = true;
        db.petpoojaConfig.mode = "live";
        db.petpoojaLogs.unshift({
          id: `sync-${Date.now()}`,
          type: "pull_inventory",
          status: "success",
          itemsUpdated: updated,
          message: `Live Petpooja sync completed — ${updated} item(s) updated.`,
          createdAt: now,
        });
        return updated;
      });

      return NextResponse.json({
        success: true,
        mode: "live",
        itemsUpdated: count,
        syncedAt: now,
      });
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Network error";
      updateDb((db) => {
        db.petpoojaLogs.unshift({
          id: `sync-${Date.now()}`,
          type: "pull_inventory",
          status: "failed",
          itemsUpdated: 0,
          message: "Failed to reach Petpooja API.",
          details: msg,
          createdAt: now,
        });
      });
      return NextResponse.json({ error: msg }, { status: 502 });
    }
  }

  // Sandbox simulation mode so client can test real inventory sync immediately
  const updatedCount = updateDb((db) => {
    const sampleChanges: string[] = [];
    let updated = 0;
    db.products.forEach((p, idx) => {
      if (idx % 2 === 0) {
        const delta = idx === 0 ? 4 : idx === 2 ? -1 : 2;
        p.stock = Math.max(1, p.stock + delta);
        p.inStock = p.stock > 0;
        p.status = "active";
        p.updatedAt = now;
        sampleChanges.push(`${p.sku} (${delta > 0 ? `+${delta}` : delta})`);
        updated += 1;
      }
    });
    db.petpoojaConfig.lastSyncAt = now;
    db.petpoojaConfig.mode = "sandbox";
    db.petpoojaLogs.unshift({
      id: `sync-${Date.now()}`,
      type: "pull_inventory",
      status: "simulated",
      itemsUpdated: updated,
      message: `Sandbox Petpooja sync updated ${updated} SKU(s) automatically.`,
      details: `${sampleChanges.join(", ")} • Connect live Petpooja API keys in Vercel env vars for production sync.`,
      createdAt: now,
    });
    return updated;
  });

  return NextResponse.json({
    success: true,
    mode: "sandbox",
    itemsUpdated: updatedCount,
    syncedAt: now,
  });
}
