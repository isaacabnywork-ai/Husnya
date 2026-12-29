import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { readDb } from "@/lib/db";

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const db = readDb();
  const totalRevenue = db.orders
    .filter((o) => o.status !== "cancelled")
    .reduce((sum, o) => sum + o.total, 0);
  const lowStockItems = db.products.filter(
    (p) => p.stock <= p.lowStockThreshold && p.status !== "draft"
  );
  const activeOffers = db.offers.filter((o) => o.active).length;
  const staffPresent = db.employees.filter(
    (e) => e.attendance === "present" || e.attendance === "remote"
  ).length;

  const statusBreakdown = db.orders.reduce<Record<string, number>>((acc, o) => {
    acc[o.status] = (acc[o.status] || 0) + 1;
    return acc;
  }, {});

  return NextResponse.json({
    metrics: {
      totalRevenue,
      totalOrders: db.orders.length,
      totalCustomers: db.customers.length,
      totalProducts: db.products.length,
      totalUnitsInStock: db.products.reduce((s, p) => s + p.stock, 0),
      lowStockCount: lowStockItems.length,
      activeOffers,
      totalStaff: db.employees.length,
      staffPresent,
      petpoojaLastSyncAt: db.petpoojaConfig.lastSyncAt,
      petpoojaMode: db.petpoojaConfig.mode,
    },
    lowStockItems,
    recentOrders: db.orders.slice(0, 6),
    recentLogs: db.petpoojaLogs.slice(0, 5),
    statusBreakdown,
  });
}
