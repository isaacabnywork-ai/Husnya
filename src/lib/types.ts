import type { Product, HeroSlide, CategorySlug } from "@/data/catalog";

export interface InventoryItem extends Product {
  sku: string;
  petpoojaItemId: string;
  stock: number;
  lowStockThreshold: number;
  costPrice: number;
  status: "active" | "draft" | "out_of_stock";
  updatedAt: string;
}

export type OrderStatus =
  | "pending"
  | "confirmed"
  | "packed"
  | "shipped"
  | "delivered"
  | "cancelled";

export type PaymentMethod = "upi" | "card" | "netbanking" | "cod";

export interface OrderItem {
  productId: string;
  sku: string;
  name: string;
  size: string;
  quantity: number;
  unitPrice: number;
  lineTotal: number;
  image: string;
}

export interface OrderRecord {
  id: string;
  customerId: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  shippingAddress: string;
  landmark?: string;
  city: string;
  state: string;
  pincode: string;
  giftNote?: string;
  shippingMethod: "standard" | "express";
  paymentMethod: PaymentMethod;
  paymentStatus: "paid" | "pending" | "refunded";
  status: OrderStatus;
  subtotal: number;
  discount: number;
  promoCode?: string;
  shippingFee: number;
  codFee: number;
  total: number;
  items: OrderItem[];
  source: "web" | "petpooja_pos";
  createdAt: string;
  updatedAt: string;
}

export interface CustomerRecord {
  id: string;
  name: string;
  email: string;
  phone: string;
  city: string;
  state: string;
  ordersCount: number;
  totalSpent: number;
  segment: "VIP" | "Repeat" | "New";
  notes: string;
  lastOrderAt: string;
  createdAt: string;
}

export interface OfferRecord {
  id: string;
  code: string;
  title: string;
  description: string;
  type: "percentage" | "flat";
  value: number;
  minOrderValue: number;
  maxDiscount?: number;
  usageCount: number;
  usageLimit: number;
  active: boolean;
  expiresAt: string;
  createdAt: string;
}

export type AttendanceStatus = "present" | "remote" | "on_leave" | "absent";

export interface EmployeeRecord {
  id: string;
  empCode: string;
  name: string;
  role: string;
  department: "Karigar Atelier" | "Retail & Sales" | "Fulfillment" | "Marketing" | "Management";
  email: string;
  phone: string;
  monthlySalary: number;
  attendance: AttendanceStatus;
  joinedAt: string;
  status: "active" | "inactive";
}

export interface StorefrontCMS {
  announcementText: string;
  marqueeItems: string[];
  freeShippingThreshold: number;
  heroSlides: HeroSlide[];
  bannerEyebrow: string;
  bannerTitle: string;
  bannerSubtitle: string;
  updatedAt: string;
}

export interface PetpoojaSyncLog {
  id: string;
  type: "pull_inventory" | "webhook_stock" | "webhook_order" | "push_order";
  status: "success" | "partial" | "failed" | "simulated";
  itemsUpdated: number;
  message: string;
  details?: string;
  createdAt: string;
}

export interface PetpoojaConfig {
  connected: boolean;
  mode: "live" | "sandbox";
  restId: string;
  lastSyncAt: string | null;
  autoSyncEnabled: boolean;
  webhookUrl: string;
}

export interface HusnyaDatabase {
  products: InventoryItem[];
  orders: OrderRecord[];
  customers: CustomerRecord[];
  offers: OfferRecord[];
  employees: EmployeeRecord[];
  cms: StorefrontCMS;
  petpoojaConfig: PetpoojaConfig;
  petpoojaLogs: PetpoojaSyncLog[];
}

export type { CategorySlug, HeroSlide, Product };
