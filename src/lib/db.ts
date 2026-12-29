import fs from "fs";
import path from "path";
import os from "os";
import { PRODUCTS, HERO_SLIDES } from "@/data/catalog";
import type {
  HusnyaDatabase,
  InventoryItem,
  OrderRecord,
  CustomerRecord,
  OfferRecord,
  EmployeeRecord,
  PetpoojaSyncLog,
} from "./types";

function nowIso() {
  return new Date().toISOString();
}

function daysAgoIso(days: number) {
  return new Date(Date.now() - days * 86400000).toISOString();
}

function createSeedDatabase(): HusnyaDatabase {
  const products: InventoryItem[] = PRODUCTS.map((p, i) => ({
    ...p,
    sku: `HUS-${String(i + 101).padStart(3, "0")}`,
    petpoojaItemId: `PP-ITEM-${1001 + i}`,
    stock: [18, 9, 24, 6, 42, 15, 7, 4][i] ?? 12,
    lowStockThreshold: 8,
    costPrice: Math.round(p.price * 0.48),
    status: "active",
    updatedAt: daysAgoIso(i),
  }));

  const customers: CustomerRecord[] = [
    {
      id: "cust-001",
      name: "Ananya Sharma",
      email: "ananya.sharma@example.com",
      phone: "+91 98111 22334",
      city: "New Delhi",
      state: "Delhi",
      ordersCount: 4,
      totalSpent: 14260,
      segment: "VIP",
      notes: "Prefers pure mulmul cotton in dusty rose & ivory shades.",
      lastOrderAt: daysAgoIso(2),
      createdAt: daysAgoIso(75),
    },
    {
      id: "cust-002",
      name: "Meera Nair",
      email: "meera.nair@example.com",
      phone: "+91 98201 44556",
      city: "Mumbai",
      state: "Maharashtra",
      ordersCount: 2,
      totalSpent: 8680,
      segment: "Repeat",
      notes: "Ordered Anarkali set for family sangeet.",
      lastOrderAt: daysAgoIso(4),
      createdAt: daysAgoIso(42),
    },
    {
      id: "cust-003",
      name: "Ritika Verma",
      email: "ritika.verma@example.com",
      phone: "+91 99001 77889",
      city: "Bengaluru",
      state: "Karnataka",
      ordersCount: 1,
      totalSpent: 1990,
      segment: "New",
      notes: "Interested in upcoming festive kurta sets.",
      lastOrderAt: daysAgoIso(6),
      createdAt: daysAgoIso(6),
    },
    {
      id: "cust-004",
      name: "Kavya Kapoor",
      email: "kavya.kapoor@example.com",
      phone: "+91 98290 66554",
      city: "Jaipur",
      state: "Rajasthan",
      ordersCount: 3,
      totalSpent: 11270,
      segment: "VIP",
      notes: "Always adds gift notes & oxidized jhumkas.",
      lastOrderAt: daysAgoIso(1),
      createdAt: daysAgoIso(60),
    },
  ];

  const orders: OrderRecord[] = [
    {
      id: "HUS-2026-4812",
      customerId: "cust-004",
      customerName: "Kavya Kapoor",
      customerEmail: "kavya.kapoor@example.com",
      customerPhone: "+91 98290 66554",
      shippingAddress: "14 Civil Lines Road, C-Scheme",
      city: "Jaipur",
      state: "Rajasthan",
      pincode: "302006",
      giftNote: "Happy Anniversary Didi!",
      shippingMethod: "express",
      paymentMethod: "upi",
      paymentStatus: "paid",
      status: "confirmed",
      subtotal: 4180,
      discount: 418,
      promoCode: "HUSNYA10",
      shippingFee: 199,
      codFee: 0,
      total: 3961,
      items: [
        {
          productId: products[0].id,
          sku: products[0].sku,
          name: products[0].name,
          size: "M",
          quantity: 1,
          unitPrice: products[0].price,
          lineTotal: products[0].price,
          image: products[0].images[0],
        },
        {
          productId: products[5].id,
          sku: products[5].sku,
          name: products[5].name,
          size: "Free Size",
          quantity: 1,
          unitPrice: products[5].price,
          lineTotal: products[5].price,
          image: products[5].images[0],
        },
      ],
      source: "web",
      createdAt: daysAgoIso(1),
      updatedAt: daysAgoIso(1),
    },
    {
      id: "HUS-2026-4799",
      customerId: "cust-001",
      customerName: "Ananya Sharma",
      customerEmail: "ananya.sharma@example.com",
      customerPhone: "+91 98111 22334",
      shippingAddress: "B-24 Defence Colony",
      city: "New Delhi",
      state: "Delhi",
      pincode: "110024",
      shippingMethod: "standard",
      paymentMethod: "card",
      paymentStatus: "paid",
      status: "shipped",
      subtotal: 5490,
      discount: 0,
      shippingFee: 0,
      codFee: 0,
      total: 5490,
      items: [
        {
          productId: products[1].id,
          sku: products[1].sku,
          name: products[1].name,
          size: "S",
          quantity: 1,
          unitPrice: products[1].price,
          lineTotal: products[1].price,
          image: products[1].images[0],
        },
      ],
      source: "web",
      createdAt: daysAgoIso(2),
      updatedAt: daysAgoIso(1),
    },
    {
      id: "HUS-2026-4765",
      customerId: "cust-002",
      customerName: "Meera Nair",
      customerEmail: "meera.nair@example.com",
      customerPhone: "+91 98201 44556",
      shippingAddress: "502 Sea Breeze Apartments, Bandra West",
      city: "Mumbai",
      state: "Maharashtra",
      pincode: "400050",
      shippingMethod: "standard",
      paymentMethod: "upi",
      paymentStatus: "paid",
      status: "delivered",
      subtotal: 3190,
      discount: 0,
      shippingFee: 0,
      codFee: 0,
      total: 3190,
      items: [
        {
          productId: products[7].id,
          sku: products[7].sku,
          name: products[7].name,
          size: "L",
          quantity: 1,
          unitPrice: products[7].price,
          lineTotal: products[7].price,
          image: products[7].images[0],
        },
      ],
      source: "petpooja_pos",
      createdAt: daysAgoIso(4),
      updatedAt: daysAgoIso(2),
    },
    {
      id: "HUS-2026-4740",
      customerId: "cust-003",
      customerName: "Ritika Verma",
      customerEmail: "ritika.verma@example.com",
      customerPhone: "+91 99001 77889",
      shippingAddress: "88 Indiranagar 100 Feet Road",
      city: "Bengaluru",
      state: "Karnataka",
      pincode: "560038",
      shippingMethod: "standard",
      paymentMethod: "cod",
      paymentStatus: "pending",
      status: "packed",
      subtotal: 1990,
      discount: 0,
      shippingFee: 149,
      codFee: 49,
      total: 2188,
      items: [
        {
          productId: products[2].id,
          sku: products[2].sku,
          name: products[2].name,
          size: "M",
          quantity: 1,
          unitPrice: products[2].price,
          lineTotal: products[2].price,
          image: products[2].images[0],
        },
      ],
      source: "web",
      createdAt: daysAgoIso(6),
      updatedAt: daysAgoIso(5),
    },
  ];

  const offers: OfferRecord[] = [
    {
      id: "off-001",
      code: "HUSNYA10",
      title: "Welcome 10% Off",
      description: "Flat 10% off on your handcrafted Husnya order.",
      type: "percentage",
      value: 10,
      minOrderValue: 999,
      maxDiscount: 1500,
      usageCount: 38,
      usageLimit: 500,
      active: true,
      expiresAt: "2027-03-31",
      createdAt: daysAgoIso(30),
    },
    {
      id: "off-002",
      code: "FESTIVE500",
      title: "Festive ₹500 Off",
      description: "Save ₹500 on Anarkali & Kurta Set orders above ₹3,999.",
      type: "flat",
      value: 500,
      minOrderValue: 3999,
      usageCount: 19,
      usageLimit: 200,
      active: true,
      expiresAt: "2027-02-28",
      createdAt: daysAgoIso(18),
    },
    {
      id: "off-003",
      code: "BRIDAL15",
      title: "Bridal Trousseau 15%",
      description: "15% privilege discount on orders above ₹7,500.",
      type: "percentage",
      value: 15,
      minOrderValue: 7500,
      maxDiscount: 2500,
      usageCount: 7,
      usageLimit: 100,
      active: false,
      expiresAt: "2027-06-30",
      createdAt: daysAgoIso(10),
    },
  ];

  const employees: EmployeeRecord[] = [
    {
      id: "emp-001",
      empCode: "HUS-EMP-01",
      name: "Divya Jaiswal",
      role: "Founder & Creative Director",
      department: "Management",
      email: "divya@husnya.com",
      phone: "+91 98390 11001",
      monthlySalary: 0,
      attendance: "present",
      joinedAt: "2024-01-10",
      status: "active",
    },
    {
      id: "emp-002",
      empCode: "HUS-EMP-02",
      name: "Shabana Begum",
      role: "Master Chikankari Karigar",
      department: "Karigar Atelier",
      email: "atelier1@husnya.com",
      phone: "+91 98390 22004",
      monthlySalary: 28000,
      attendance: "present",
      joinedAt: "2024-03-15",
      status: "active",
    },
    {
      id: "emp-003",
      empCode: "HUS-EMP-03",
      name: "Rizwan Ansari",
      role: "Handwork Quality Lead",
      department: "Karigar Atelier",
      email: "atelier2@husnya.com",
      phone: "+91 98390 33007",
      monthlySalary: 24500,
      attendance: "present",
      joinedAt: "2024-06-01",
      status: "active",
    },
    {
      id: "emp-004",
      empCode: "HUS-EMP-04",
      name: "Pooja Tiwari",
      role: "Boutique & Order Coordinator",
      department: "Fulfillment",
      email: "orders@husnya.com",
      phone: "+91 98390 44012",
      monthlySalary: 22000,
      attendance: "remote",
      joinedAt: "2025-01-20",
      status: "active",
    },
    {
      id: "emp-005",
      empCode: "HUS-EMP-05",
      name: "Simran Kaur",
      role: "Social & Styling Executive",
      department: "Marketing",
      email: "social@husnya.com",
      phone: "+91 98390 55019",
      monthlySalary: 25000,
      attendance: "on_leave",
      joinedAt: "2025-05-05",
      status: "active",
    },
  ];

  const petpoojaLogs: PetpoojaSyncLog[] = [
    {
      id: "sync-001",
      type: "pull_inventory",
      status: "simulated",
      itemsUpdated: 8,
      message: "Initial catalog mapped to Petpooja item IDs (Sandbox Mode).",
      details: "Add PETPOOJA_API_KEY, PETPOOJA_API_SECRET & PETPOOJA_REST_ID to enable live API pull.",
      createdAt: daysAgoIso(1),
    },
  ];

  return {
    products,
    orders,
    customers,
    offers,
    employees,
    cms: {
      announcementText: "On orders above ₹2,499 across India. Handcrafted in Lucknow.",
      freeShippingThreshold: 2499,
      marqueeItems: [
        "Authentic Lucknowi Chikankari",
        "Handcrafted by Master Karigars",
        "Pure Mulmul & Georgette",
        "Artisan Jewellery & Festive Sets",
        "Complimentary Express Shipping Above ₹2,499",
      ],
      heroSlides: HERO_SLIDES,
      bannerEyebrow: "The Lucknowi Edit",
      bannerTitle: "Crafted by Hand, Worn with Grace",
      bannerSubtitle:
        "Fluid georgette Anarkalis, airy mulmul kurtis, and heirloom mirror jhumkas brought straight from Lucknow's finest artisans.",
      updatedAt: nowIso(),
    },
    petpoojaConfig: {
      connected: Boolean(
        process.env.PETPOOJA_API_KEY &&
          process.env.PETPOOJA_API_SECRET &&
          process.env.PETPOOJA_REST_ID
      ),
      mode:
        process.env.PETPOOJA_API_KEY &&
        process.env.PETPOOJA_API_SECRET &&
        process.env.PETPOOJA_REST_ID
          ? "live"
          : "sandbox",
      restId: process.env.PETPOOJA_REST_ID || "DEMO-REST-LKO-01",
      lastSyncAt: daysAgoIso(1),
      autoSyncEnabled: true,
      webhookUrl: "/api/petpooja/webhook",
    },
    petpoojaLogs,
  };
}

// Store in memory + persist to JSON file on disk (uses /tmp on serverless read-only environments)
const DB_DIR =
  process.env.VERCEL === "1"
    ? os.tmpdir()
    : path.join(process.cwd(), ".data");
const DB_FILE = path.join(DB_DIR, "husnya-db.json");

const globalForDb = globalThis as unknown as {
  __husnyaDb?: HusnyaDatabase;
};

export function readDb(): HusnyaDatabase {
  if (globalForDb.__husnyaDb) {
    return globalForDb.__husnyaDb;
  }
  try {
    if (fs.existsSync(DB_FILE)) {
      const raw = fs.readFileSync(DB_FILE, "utf8");
      const parsed = JSON.parse(raw) as HusnyaDatabase;
      globalForDb.__husnyaDb = parsed;
      return parsed;
    }
  } catch {
    // Fallback to seed
  }
  const seed = createSeedDatabase();
  globalForDb.__husnyaDb = seed;
  writeDb(seed);
  return seed;
}

export function writeDb(db: HusnyaDatabase): void {
  globalForDb.__husnyaDb = db;
  try {
    if (!fs.existsSync(DB_DIR)) {
      fs.mkdirSync(DB_DIR, { recursive: true });
    }
    fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2), "utf8");
  } catch {
    // Serverless environments may disallow persistent writes; in-memory state stays live
  }
}

export function updateDb<T>(mutator: (db: HusnyaDatabase) => T): T {
  const db = readDb();
  const result = mutator(db);
  writeDb(db);
  return result;
}
