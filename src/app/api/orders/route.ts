import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { readDb, updateDb } from "@/lib/db";
import type { OrderRecord, OrderItem, PaymentMethod } from "@/lib/types";

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const db = readDb();
  return NextResponse.json({ orders: db.orders });
}

// Public endpoint called by /checkout when a customer places an order
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const rawItems = Array.isArray(body.items) ? body.items : [];
    if (rawItems.length === 0) {
      return NextResponse.json({ error: "Order must include at least one item." }, { status: 400 });
    }

    const customerName = String(body.customerName || "").trim();
    const customerEmail = String(body.customerEmail || "").trim().toLowerCase();
    const customerPhone = String(body.customerPhone || "").trim();
    const shippingAddress = String(body.shippingAddress || "").trim();
    const city = String(body.city || "").trim();
    const state = String(body.state || "Uttar Pradesh").trim();
    const pincode = String(body.pincode || "").trim();

    if (!customerName || !customerEmail || !customerPhone || !shippingAddress || !city || !pincode) {
      return NextResponse.json(
        { error: "Please complete all required shipping details." },
        { status: 400 }
      );
    }

    const order = updateDb((db) => {
      const orderItems: OrderItem[] = rawItems.map((it: Record<string, unknown>) => {
        const productId = String(it.productId || "");
        const qty = Math.max(1, Number(it.quantity || 1));
        const prod = db.products.find((p) => p.id === productId);
        const unitPrice = prod ? prod.price : Number(it.unitPrice || 0);

        if (prod) {
          prod.stock = Math.max(0, prod.stock - qty);
          prod.inStock = prod.stock > 0;
          if (prod.stock === 0) prod.status = "out_of_stock";
          prod.updatedAt = new Date().toISOString();
        }

        return {
          productId,
          sku: prod?.sku || "HUS-WEB",
          name: prod?.name || String(it.name || "Husnya Product"),
          size: String(it.size || "Free Size"),
          quantity: qty,
          unitPrice,
          lineTotal: unitPrice * qty,
          image: prod?.images[0] || String(it.image || "/images/husnya/hero-3.jpg"),
        };
      });

      const subtotal = orderItems.reduce((sum, i) => sum + i.lineTotal, 0);
      let discount = 0;
      let appliedCode: string | undefined;

      if (body.promoCode) {
        const code = String(body.promoCode).trim().toUpperCase();
        const offer = db.offers.find((o) => o.code === code && o.active);
        if (offer && subtotal >= offer.minOrderValue && offer.usageCount < offer.usageLimit) {
          if (offer.type === "percentage") {
            const raw = Math.round((subtotal * offer.value) / 100);
            discount = offer.maxDiscount ? Math.min(raw, offer.maxDiscount) : raw;
          } else {
            discount = offer.value;
          }
          offer.usageCount += 1;
          appliedCode = offer.code;
        }
      }

      const shippingMethod: "standard" | "express" =
        body.shippingMethod === "express" ? "express" : "standard";
      const shippingFee =
        shippingMethod === "express"
          ? 199
          : subtotal >= db.cms.freeShippingThreshold
          ? 0
          : 149;
      const paymentMethod: PaymentMethod = ["upi", "card", "netbanking", "cod"].includes(
        body.paymentMethod
      )
        ? body.paymentMethod
        : "upi";
      const codFee = paymentMethod === "cod" ? 49 : 0;
      const total = Math.max(0, subtotal - discount + shippingFee + codFee);

      // Upsert Customer CRM profile
      let customer = db.customers.find((c) => c.email === customerEmail);
      const now = new Date().toISOString();
      if (customer) {
        customer.ordersCount += 1;
        customer.totalSpent += total;
        customer.lastOrderAt = now;
        customer.name = customerName;
        customer.phone = customerPhone;
        customer.city = city;
        customer.state = state;
        customer.segment =
          customer.totalSpent >= 10000
            ? "VIP"
            : customer.ordersCount >= 2
            ? "Repeat"
            : "New";
      } else {
        customer = {
          id: `cust-${Date.now()}`,
          name: customerName,
          email: customerEmail,
          phone: customerPhone,
          city,
          state,
          ordersCount: 1,
          totalSpent: total,
          segment: total >= 10000 ? "VIP" : "New",
          notes: "Created automatically from website checkout.",
          lastOrderAt: now,
          createdAt: now,
        };
        db.customers.unshift(customer);
      }

      const newOrder: OrderRecord = {
        id: `HUS-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`,
        customerId: customer.id,
        customerName,
        customerEmail,
        customerPhone,
        shippingAddress,
        landmark: body.landmark ? String(body.landmark).trim() : undefined,
        city,
        state,
        pincode,
        giftNote: body.giftNote ? String(body.giftNote).trim() : undefined,
        shippingMethod,
        paymentMethod,
        paymentStatus: paymentMethod === "cod" ? "pending" : "paid",
        status: paymentMethod === "cod" ? "pending" : "confirmed",
        subtotal,
        discount,
        promoCode: appliedCode,
        shippingFee,
        codFee,
        total,
        items: orderItems,
        source: "web",
        createdAt: now,
        updatedAt: now,
      };

      db.orders.unshift(newOrder);

      // Log Petpooja outbound push record
      db.petpoojaLogs.unshift({
        id: `sync-${Date.now()}`,
        type: "push_order",
        status: db.petpoojaConfig.mode === "live" ? "success" : "simulated",
        itemsUpdated: orderItems.length,
        message: `Order ${newOrder.id} queued for Petpooja inventory deduction.`,
        details: orderItems.map((i) => `${i.sku} x${i.quantity}`).join(", "),
        createdAt: now,
      });

      return newOrder;
    });

    return NextResponse.json({ order }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Failed to place order." }, { status: 400 });
  }
}

export async function PATCH(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const body = await request.json();
    const id = String(body.id || "");
    const updated = updateDb((db) => {
      const idx = db.orders.findIndex((o) => o.id === id);
      if (idx === -1) return null;
      db.orders[idx] = {
        ...db.orders[idx],
        status: body.status ?? db.orders[idx].status,
        paymentStatus: body.paymentStatus ?? db.orders[idx].paymentStatus,
        updatedAt: new Date().toISOString(),
      };
      return db.orders[idx];
    });
    if (!updated) return NextResponse.json({ error: "Order not found." }, { status: 404 });
    return NextResponse.json({ order: updated });
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
}
