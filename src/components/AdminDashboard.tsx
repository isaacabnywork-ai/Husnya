"use client";

import React, { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  LayoutDashboard,
  Package,
  ShoppingBag,
  Users,
  Tag,
  UserCheck,
  Palette,
  RefreshCw,
  LogOut,
  Plus,
  Trash2,
  AlertTriangle,
  ExternalLink,
  Copy,
  Check,
  Menu,
  X,
} from "lucide-react";
import { formatINR } from "@/data/catalog";
import type {
  InventoryItem,
  OrderRecord,
  OrderStatus,
  CustomerRecord,
  OfferRecord,
  EmployeeRecord,
  AttendanceStatus,
  StorefrontCMS,
  PetpoojaConfig,
  PetpoojaSyncLog,
} from "@/lib/types";

type AdminTab =
  | "overview"
  | "inventory"
  | "orders"
  | "customers"
  | "offers"
  | "hrms"
  | "cms"
  | "petpooja";

interface OverviewMetrics {
  totalRevenue: number;
  totalOrders: number;
  totalCustomers: number;
  totalProducts: number;
  totalUnitsInStock: number;
  lowStockCount: number;
  activeOffers: number;
  totalStaff: number;
  staffPresent: number;
  petpoojaLastSyncAt: string | null;
  petpoojaMode: "live" | "sandbox";
}

const NAV_ITEMS: { id: AdminTab; label: string; icon: React.ComponentType<{ className?: string; strokeWidth?: number }> }[] = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "inventory", label: "Inventory", icon: Package },
  { id: "orders", label: "Sales & Orders", icon: ShoppingBag },
  { id: "customers", label: "Customers", icon: Users },
  { id: "offers", label: "Offers & Promos", icon: Tag },
  { id: "hrms", label: "HRMS & Staff", icon: UserCheck },
  { id: "cms", label: "Frontend CMS", icon: Palette },
  { id: "petpooja", label: "Petpooja Sync", icon: RefreshCw },
];

const ORDER_STATUSES: OrderStatus[] = [
  "pending",
  "confirmed",
  "packed",
  "shipped",
  "delivered",
  "cancelled",
];

const ATTENDANCE_OPTIONS: AttendanceStatus[] = [
  "present",
  "remote",
  "on_leave",
  "absent",
];

export function AdminDashboard() {
  const router = useRouter();
  const [tab, setTab] = useState<AdminTab>("overview");
  const [mobileMenu, setMobileMenu] = useState(false);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState<string | null>(null);

  const [metrics, setMetrics] = useState<OverviewMetrics | null>(null);
  const [products, setProducts] = useState<InventoryItem[]>([]);
  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [customers, setCustomers] = useState<CustomerRecord[]>([]);
  const [offers, setOffers] = useState<OfferRecord[]>([]);
  const [employees, setEmployees] = useState<EmployeeRecord[]>([]);
  const [cms, setCms] = useState<StorefrontCMS | null>(null);
  const [ppConfig, setPpConfig] = useState<PetpoojaConfig | null>(null);
  const [ppLogs, setPpLogs] = useState<PetpoojaSyncLog[]>([]);
  const [syncing, setSyncing] = useState(false);
  const [copiedWebhook, setCopiedWebhook] = useState(false);

  // Forms state
  const [newProduct, setNewProduct] = useState({
    name: "",
    sku: "",
    petpoojaItemId: "",
    category: "chikankari-kurtis",
    categoryLabel: "Chikankari Kurtis",
    price: "2490",
    stock: "12",
  });
  const [newOffer, setNewOffer] = useState({
    code: "",
    title: "",
    type: "percentage" as "percentage" | "flat",
    value: "15",
    minOrderValue: "1499",
    expiresAt: "2027-06-30",
  });
  const [newEmp, setNewEmp] = useState({
    name: "",
    role: "",
    department: "Karigar Atelier",
    phone: "",
    monthlySalary: "22000",
  });

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast((p) => (p === msg ? null : p)), 2800);
  };

  const loadAll = useCallback(async () => {
    try {
      const [ov, pr, or, cu, of, hr, cm, pp] = await Promise.all([
        fetch("/api/admin/overview"),
        fetch("/api/products"),
        fetch("/api/orders"),
        fetch("/api/customers"),
        fetch("/api/offers"),
        fetch("/api/hrms"),
        fetch("/api/cms"),
        fetch("/api/petpooja/sync"),
      ]);

      if (ov.status === 401) {
        router.replace("/admin/login");
        return;
      }

      const [ovD, prD, orD, cuD, ofD, hrD, cmD, ppD] = await Promise.all([
        ov.json(),
        pr.json(),
        or.json(),
        cu.json(),
        of.json(),
        hr.json(),
        cm.json(),
        pp.json(),
      ]);

      setMetrics(ovD.metrics || null);
      setProducts(prD.products || []);
      setOrders(orD.orders || []);
      setCustomers(cuD.customers || []);
      setOffers(ofD.offers || []);
      setEmployees(hrD.employees || []);
      setCms(cmD.cms || null);
      setPpConfig(ppD.config || null);
      setPpLogs(ppD.logs || []);
    } catch {
      notify("Failed to load dashboard data.");
    } finally {
      setLoading(false);
    }
  }, [router]);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
  };

  const handleStockChange = async (product: InventoryItem, delta: number) => {
    const nextStock = Math.max(0, product.stock + delta);
    const res = await fetch("/api/products", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: product.id, stock: nextStock }),
    });
    if (res.ok) {
      notify(`Updated ${product.sku} stock to ${nextStock}`);
      loadAll();
    }
  };

  const handleAddProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...newProduct,
        price: Number(newProduct.price),
        stock: Number(newProduct.stock),
      }),
    });
    if (res.ok) {
      notify("Product added to inventory.");
      setNewProduct({
        name: "",
        sku: "",
        petpoojaItemId: "",
        category: "chikankari-kurtis",
        categoryLabel: "Chikankari Kurtis",
        price: "2490",
        stock: "12",
      });
      loadAll();
    }
  };

  const handleDeleteProduct = async (id: string) => {
    const res = await fetch(`/api/products?id=${id}`, { method: "DELETE" });
    if (res.ok) {
      notify("Product removed.");
      loadAll();
    }
  };

  const handleOrderStatus = async (id: string, status: OrderStatus) => {
    const res = await fetch("/api/orders", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });
    if (res.ok) {
      notify(`Order ${id} marked ${status}`);
      loadAll();
    }
  };

  const handleAddOffer = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/offers", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...newOffer,
        value: Number(newOffer.value),
        minOrderValue: Number(newOffer.minOrderValue),
      }),
    });
    if (res.ok) {
      notify(`Offer ${newOffer.code.toUpperCase()} created.`);
      setNewOffer({
        code: "",
        title: "",
        type: "percentage",
        value: "15",
        minOrderValue: "1499",
        expiresAt: "2027-06-30",
      });
      loadAll();
    }
  };

  const handleToggleOffer = async (offer: OfferRecord) => {
    const res = await fetch("/api/offers", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: offer.id, active: !offer.active }),
    });
    if (res.ok) {
      notify(`${offer.code} ${!offer.active ? "activated" : "paused"}`);
      loadAll();
    }
  };

  const handleDeleteOffer = async (id: string) => {
    const res = await fetch(`/api/offers?id=${id}`, { method: "DELETE" });
    if (res.ok) {
      notify("Offer deleted.");
      loadAll();
    }
  };

  const handleAddEmployee = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/hrms", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...newEmp,
        monthlySalary: Number(newEmp.monthlySalary),
      }),
    });
    if (res.ok) {
      notify("Team member added.");
      setNewEmp({
        name: "",
        role: "",
        department: "Karigar Atelier",
        phone: "",
        monthlySalary: "22000",
      });
      loadAll();
    }
  };

  const handleAttendance = async (id: string, attendance: AttendanceStatus) => {
    const res = await fetch("/api/hrms", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, attendance }),
    });
    if (res.ok) {
      notify("Attendance updated.");
      loadAll();
    }
  };

  const handleSaveCms = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!cms) return;
    const res = await fetch("/api/cms", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(cms),
    });
    if (res.ok) {
      notify("Storefront CMS saved.");
      loadAll();
    }
  };

  const handlePetpoojaSync = async () => {
    setSyncing(true);
    try {
      const res = await fetch("/api/petpooja/sync", { method: "POST" });
      const data = await res.json();
      if (res.ok) {
        notify(`Petpooja ${data.mode} sync done: ${data.itemsUpdated} SKUs updated.`);
        loadAll();
      } else {
        notify(data.error || "Petpooja sync failed.");
      }
    } finally {
      setSyncing(false);
    }
  };

  const webhookFullUrl =
    typeof window !== "undefined"
      ? `${window.location.origin}/api/petpooja/webhook`
      : "https://husnya.vercel.app/api/petpooja/webhook";

  const copyWebhook = () => {
    navigator.clipboard?.writeText(webhookFullUrl);
    setCopiedWebhook(true);
    setTimeout(() => setCopiedWebhook(false), 1800);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#fffafa] flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-[#c99738] border-t-transparent rounded-full animate-spin mx-auto mb-3" />
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#766669]">
            Loading Husnya Back Office...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#fcf6f7] flex text-[#1e1617]">
      {/* Left Sidebar */}
      <aside className="hidden lg:flex w-[260px] shrink-0 bg-[#24171a] text-white flex-col border-r border-[#c99738]/25">
        <div className="px-6 py-6 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white rounded-sm flex items-center justify-center p-1">
              <Image
                src="/images/husnya-logo.jpg"
                alt="Husnya"
                width={40}
                height={28}
                className="object-contain"
              />
            </div>
            <div>
              <p className="font-serif text-[19px] text-[#f4dce0] leading-none">HUSNYA</p>
              <p className="text-[9px] uppercase tracking-[0.22em] text-[#e7c980] mt-1">
                Admin Suite
              </p>
            </div>
          </div>
        </div>

        <nav className="flex-1 px-3 py-5 space-y-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-2.5 text-[12px] tracking-[0.06em] transition-colors cursor-pointer ${
                  active
                    ? "bg-[#c99738] text-white font-medium"
                    : "text-[#e5d2d6] hover:bg-white/10 hover:text-white"
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" strokeWidth={1.6} />
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-white/10 space-y-2">
          <Link
            href="/"
            className="w-full flex items-center justify-center gap-2 py-2.5 text-[11px] uppercase tracking-[0.14em] border border-[#e7c980]/35 text-[#f4dce0] hover:bg-white/10 transition-colors"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            View Storefront
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 py-2 text-[11px] uppercase tracking-[0.14em] text-[#cbb5b9] hover:text-white transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Bar */}
        <header className="bg-white border-b border-[#efdcdc] px-6 h-[68px] flex items-center justify-between gap-4 sticky top-0 z-30">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenu((v) => !v)}
              className="lg:hidden p-1.5 border border-[#efdcdc] text-[#24171a]"
              aria-label="Toggle admin menu"
            >
              {mobileMenu ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
            <div>
              <h1 className="font-serif text-[22px] leading-none text-[#1e1617]">
                {NAV_ITEMS.find((n) => n.id === tab)?.label}
              </h1>
              <p className="text-[10px] uppercase tracking-[0.18em] text-[#8a7579] mt-1">
                Husnya by Divya Jaiswal • Backend & Petpooja Sync
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handlePetpoojaSync}
              disabled={syncing}
              className="inline-flex items-center gap-2 px-4 py-2 bg-[#fcf4f5] border border-[#c99738]/60 hover:bg-[#c99738] hover:text-white text-[#24171a] text-[10px] uppercase tracking-[0.16em] font-medium transition-colors cursor-pointer disabled:opacity-60"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${syncing ? "animate-spin" : ""}`} />
              {syncing ? "Syncing..." : "Sync Petpooja"}
            </button>
          </div>
        </header>

        {/* Mobile Nav Drawer */}
        {mobileMenu && (
          <div className="lg:hidden bg-[#24171a] text-white px-4 py-3 grid grid-cols-2 gap-1.5">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setTab(item.id);
                  setMobileMenu(false);
                }}
                className={`px-3 py-2 text-left text-[11px] uppercase tracking-[0.12em] ${
                  tab === item.id ? "bg-[#c99738] text-white" : "text-[#e5d2d6]"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}

        <main className="p-6 md:p-8 max-w-[1320px] w-full mx-auto space-y-6">
          {/* OVERVIEW */}
          {tab === "overview" && metrics && (
            <>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { label: "Total Revenue", value: formatINR(metrics.totalRevenue), sub: `${metrics.totalOrders} total orders` },
                  { label: "Stock Units", value: String(metrics.totalUnitsInStock), sub: `${metrics.totalProducts} active SKUs` },
                  { label: "Customers (CRM)", value: String(metrics.totalCustomers), sub: `${metrics.activeOffers} live offers` },
                  { label: "Staff Present", value: `${metrics.staffPresent} / ${metrics.totalStaff}`, sub: `Petpooja: ${metrics.petpoojaMode.toUpperCase()}` },
                ].map((kpi) => (
                  <div key={kpi.label} className="bg-white border border-[#efdcdc] p-5">
                    <p className="text-[10px] uppercase tracking-[0.18em] text-[#b86b77] font-medium mb-1">
                      {kpi.label}
                    </p>
                    <p className="font-serif text-[30px] text-[#1e1617] leading-tight">
                      {kpi.value}
                    </p>
                    <p className="text-[11px] text-[#8a7579] mt-1">{kpi.sub}</p>
                  </div>
                ))}
              </div>

              {metrics.lowStockCount > 0 && (
                <div className="bg-[#fff7f0] border border-[#c99738]/60 px-5 py-4 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <AlertTriangle className="w-5 h-5 text-[#c99738] shrink-0" />
                    <p className="text-[13px] text-[#5e4326]">
                      <strong>{metrics.lowStockCount} item(s)</strong> are running low on stock. Update quantities or run a Petpooja sync.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setTab("inventory")}
                    className="text-[10px] uppercase tracking-[0.16em] text-[#c99738] font-semibold underline shrink-0 cursor-pointer"
                  >
                    View Inventory
                  </button>
                </div>
              )}

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-7 bg-white border border-[#efdcdc] p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="font-serif text-[20px]">Recent Orders</h2>
                    <button
                      type="button"
                      onClick={() => setTab("orders")}
                      className="text-[10px] uppercase tracking-[0.16em] text-[#b86b77] cursor-pointer"
                    >
                      View All
                    </button>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-[12px]">
                      <thead className="border-b border-[#f0dfe2] text-[10px] uppercase tracking-[0.14em] text-[#8a7579]">
                        <tr>
                          <th className="pb-2.5">Order ID</th>
                          <th className="pb-2.5">Customer</th>
                          <th className="pb-2.5">Source</th>
                          <th className="pb-2.5">Total</th>
                          <th className="pb-2.5">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#f6ecee]">
                        {orders.slice(0, 5).map((o) => (
                          <tr key={o.id}>
                            <td className="py-3 font-medium">{o.id}</td>
                            <td className="py-3">{o.customerName}</td>
                            <td className="py-3">
                              <span className="px-2 py-0.5 text-[9px] uppercase tracking-[0.12em] bg-[#fcf4f5] border border-[#efdcdc]">
                                {o.source === "petpooja_pos" ? "POS" : "WEB"}
                              </span>
                            </td>
                            <td className="py-3 font-medium text-[#b86b77]">{formatINR(o.total)}</td>
                            <td className="py-3 uppercase text-[10px] tracking-[0.12em]">{o.status}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="lg:col-span-5 bg-white border border-[#efdcdc] p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="font-serif text-[20px]">Petpooja Activity</h2>
                    <button
                      type="button"
                      onClick={() => setTab("petpooja")}
                      className="text-[10px] uppercase tracking-[0.16em] text-[#c99738] cursor-pointer"
                    >
                      Configure
                    </button>
                  </div>
                  <div className="space-y-3">
                    {ppLogs.slice(0, 5).map((log) => (
                      <div key={log.id} className="pb-3 border-b border-[#f6ecee] text-[12px]">
                        <div className="flex items-center justify-between mb-0.5">
                          <span className="font-medium text-[#1e1617]">{log.type.replace("_", " ")}</span>
                          <span className={`text-[9px] uppercase tracking-[0.12em] px-2 py-0.5 ${
                            log.status === "success"
                              ? "bg-[#e9f5ee] text-[#1f6b43]"
                              : log.status === "failed"
                              ? "bg-[#fdecec] text-[#a13232]"
                              : "bg-[#fcf4f5] text-[#b86b77]"
                          }`}>
                            {log.status}
                          </span>
                        </div>
                        <p className="text-[#66575a] font-light">{log.message}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </>
          )}

          {/* INVENTORY */}
          {tab === "inventory" && (
            <div className="space-y-6">
              <form
                onSubmit={handleAddProduct}
                className="bg-white border border-[#efdcdc] p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3 items-end"
              >
                <div className="lg:col-span-2">
                  <label className="block text-[10px] uppercase tracking-[0.14em] text-[#766669] mb-1">
                    Product Name *
                  </label>
                  <input
                    required
                    value={newProduct.name}
                    onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                    placeholder="Ivory Gota Chikankari Kurta"
                    className="w-full h-[38px] px-3 border border-[#e6d5d7] text-[12px] outline-none focus:border-[#c99738]"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.14em] text-[#766669] mb-1">
                    SKU / Petpooja ID
                  </label>
                  <input
                    value={newProduct.petpoojaItemId}
                    onChange={(e) =>
                      setNewProduct({ ...newProduct, petpoojaItemId: e.target.value })
                    }
                    placeholder="PP-ITEM-2001"
                    className="w-full h-[38px] px-3 border border-[#e6d5d7] text-[12px] outline-none focus:border-[#c99738]"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.14em] text-[#766669] mb-1">
                    Price (₹)
                  </label>
                  <input
                    type="number"
                    required
                    value={newProduct.price}
                    onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
                    className="w-full h-[38px] px-3 border border-[#e6d5d7] text-[12px] outline-none focus:border-[#c99738]"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.14em] text-[#766669] mb-1">
                    Stock Qty
                  </label>
                  <input
                    type="number"
                    required
                    value={newProduct.stock}
                    onChange={(e) => setNewProduct({ ...newProduct, stock: e.target.value })}
                    className="w-full h-[38px] px-3 border border-[#e6d5d7] text-[12px] outline-none focus:border-[#c99738]"
                  />
                </div>
                <button
                  type="submit"
                  className="h-[38px] bg-[#24171a] hover:bg-[#c99738] text-white text-[10px] uppercase tracking-[0.16em] inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" /> Add SKU
                </button>
              </form>

              <div className="bg-white border border-[#efdcdc] overflow-x-auto">
                <table className="w-full text-left text-[12px]">
                  <thead className="bg-[#fcf4f5] border-b border-[#efdcdc] text-[10px] uppercase tracking-[0.14em] text-[#766669]">
                    <tr>
                      <th className="p-4">Product</th>
                      <th className="p-4">SKU</th>
                      <th className="p-4">Petpooja ID</th>
                      <th className="p-4">Price</th>
                      <th className="p-4">Stock Level</th>
                      <th className="p-4">Status</th>
                      <th className="p-4 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#f6ecee]">
                    {products.map((p) => (
                      <tr key={p.id}>
                        <td className="p-4 font-medium text-[#1e1617]">{p.name}</td>
                        <td className="p-4 text-[#766669]">{p.sku}</td>
                        <td className="p-4 font-mono text-[11px] text-[#c99738]">{p.petpoojaItemId}</td>
                        <td className="p-4 font-medium">{formatINR(p.price)}</td>
                        <td className="p-4">
                          <div className="inline-flex items-center border border-[#e6d5d7]">
                            <button
                              type="button"
                              onClick={() => handleStockChange(p, -1)}
                              className="w-7 h-7 hover:bg-[#fcf4f5] cursor-pointer"
                            >
                              -
                            </button>
                            <span
                              className={`w-10 text-center font-medium ${
                                p.stock <= p.lowStockThreshold ? "text-[#b86b77]" : ""
                              }`}
                            >
                              {p.stock}
                            </span>
                            <button
                              type="button"
                              onClick={() => handleStockChange(p, 1)}
                              className="w-7 h-7 hover:bg-[#fcf4f5] cursor-pointer"
                            >
                              +
                            </button>
                          </div>
                        </td>
                        <td className="p-4">
                          <span
                            className={`px-2 py-0.5 text-[9px] uppercase tracking-[0.12em] ${
                              p.stock === 0
                                ? "bg-[#fdecec] text-[#a13232]"
                                : p.stock <= p.lowStockThreshold
                                ? "bg-[#fff4e6] text-[#a86a18]"
                                : "bg-[#e9f5ee] text-[#1f6b43]"
                            }`}
                          >
                            {p.stock === 0
                              ? "Out of stock"
                              : p.stock <= p.lowStockThreshold
                              ? "Low stock"
                              : "In stock"}
                          </span>
                        </td>
                        <td className="p-4 text-right">
                          <button
                            type="button"
                            onClick={() => handleDeleteProduct(p.id)}
                            aria-label="Delete product"
                            className="text-[#9e8e91] hover:text-[#a13232] cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ORDERS */}
          {tab === "orders" && (
            <div className="bg-white border border-[#efdcdc] overflow-x-auto">
              <table className="w-full text-left text-[12px]">
                <thead className="bg-[#fcf4f5] border-b border-[#efdcdc] text-[10px] uppercase tracking-[0.14em] text-[#766669]">
                  <tr>
                    <th className="p-4">Order</th>
                    <th className="p-4">Customer</th>
                    <th className="p-4">Items</th>
                    <th className="p-4">Source</th>
                    <th className="p-4">Payment</th>
                    <th className="p-4">Total</th>
                    <th className="p-4">Fulfillment Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#f6ecee]">
                  {orders.map((o) => (
                    <tr key={o.id}>
                      <td className="p-4">
                        <p className="font-medium">{o.id}</p>
                        <p className="text-[10px] text-[#8a7579]">
                          {new Date(o.createdAt).toLocaleDateString("en-IN")}
                        </p>
                      </td>
                      <td className="p-4">
                        <p className="font-medium">{o.customerName}</p>
                        <p className="text-[11px] text-[#766669]">
                          {o.city}, {o.state}
                        </p>
                      </td>
                      <td className="p-4 text-[#555]">
                        {o.items.map((it) => `${it.name} (${it.size}×${it.quantity})`).join(", ")}
                      </td>
                      <td className="p-4">
                        <span className="px-2 py-0.5 text-[9px] uppercase tracking-[0.12em] bg-[#fcf4f5] border border-[#efdcdc]">
                          {o.source === "petpooja_pos" ? "Petpooja POS" : "Website"}
                        </span>
                      </td>
                      <td className="p-4 uppercase text-[10px] tracking-[0.12em]">
                        {o.paymentMethod} • {o.paymentStatus}
                      </td>
                      <td className="p-4 font-semibold text-[#b86b77]">{formatINR(o.total)}</td>
                      <td className="p-4">
                        <select
                          value={o.status}
                          onChange={(e) => handleOrderStatus(o.id, e.target.value as OrderStatus)}
                          className="border border-[#e6d5d7] bg-white px-2.5 py-1.5 text-[11px] uppercase outline-none cursor-pointer"
                        >
                          {ORDER_STATUSES.map((st) => (
                            <option key={st} value={st}>
                              {st}
                            </option>
                          ))}
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* CUSTOMERS */}
          {tab === "customers" && (
            <div className="bg-white border border-[#efdcdc] overflow-x-auto">
              <table className="w-full text-left text-[12px]">
                <thead className="bg-[#fcf4f5] border-b border-[#efdcdc] text-[10px] uppercase tracking-[0.14em] text-[#766669]">
                  <tr>
                    <th className="p-4">Customer</th>
                    <th className="p-4">Contact</th>
                    <th className="p-4">Location</th>
                    <th className="p-4">Orders</th>
                    <th className="p-4">Total Spent</th>
                    <th className="p-4">Segment</th>
                    <th className="p-4">Notes</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#f6ecee]">
                  {customers.map((c) => (
                    <tr key={c.id}>
                      <td className="p-4 font-medium">{c.name}</td>
                      <td className="p-4 text-[#66575a]">
                        <p>{c.email}</p>
                        <p className="text-[11px]">{c.phone}</p>
                      </td>
                      <td className="p-4">
                        {c.city}, {c.state}
                      </td>
                      <td className="p-4">{c.ordersCount}</td>
                      <td className="p-4 font-medium text-[#b86b77]">{formatINR(c.totalSpent)}</td>
                      <td className="p-4">
                        <span
                          className={`px-2 py-0.5 text-[9px] uppercase tracking-[0.14em] text-white ${
                            c.segment === "VIP"
                              ? "bg-[#c99738]"
                              : c.segment === "Repeat"
                              ? "bg-[#b86b77]"
                              : "bg-[#24171a]"
                          }`}
                        >
                          {c.segment}
                        </span>
                      </td>
                      <td className="p-4 text-[#766669] max-w-[240px]">{c.notes}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* OFFERS */}
          {tab === "offers" && (
            <div className="space-y-6">
              <form
                onSubmit={handleAddOffer}
                className="bg-white border border-[#efdcdc] p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3 items-end"
              >
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.14em] text-[#766669] mb-1">
                    Code *
                  </label>
                  <input
                    required
                    value={newOffer.code}
                    onChange={(e) => setNewOffer({ ...newOffer, code: e.target.value })}
                    placeholder="SUMMER15"
                    className="w-full h-[38px] px-3 border border-[#e6d5d7] text-[12px] uppercase outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.14em] text-[#766669] mb-1">
                    Title *
                  </label>
                  <input
                    required
                    value={newOffer.title}
                    onChange={(e) => setNewOffer({ ...newOffer, title: e.target.value })}
                    placeholder="Summer Edit 15%"
                    className="w-full h-[38px] px-3 border border-[#e6d5d7] text-[12px] outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.14em] text-[#766669] mb-1">
                    Type
                  </label>
                  <select
                    value={newOffer.type}
                    onChange={(e) =>
                      setNewOffer({
                        ...newOffer,
                        type: e.target.value as "percentage" | "flat",
                      })
                    }
                    className="w-full h-[38px] px-3 border border-[#e6d5d7] text-[12px] bg-white"
                  >
                    <option value="percentage">Percentage (%)</option>
                    <option value="flat">Flat (₹)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.14em] text-[#766669] mb-1">
                    Value
                  </label>
                  <input
                    type="number"
                    required
                    value={newOffer.value}
                    onChange={(e) => setNewOffer({ ...newOffer, value: e.target.value })}
                    className="w-full h-[38px] px-3 border border-[#e6d5d7] text-[12px] outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.14em] text-[#766669] mb-1">
                    Min Order (₹)
                  </label>
                  <input
                    type="number"
                    required
                    value={newOffer.minOrderValue}
                    onChange={(e) =>
                      setNewOffer({ ...newOffer, minOrderValue: e.target.value })
                    }
                    className="w-full h-[38px] px-3 border border-[#e6d5d7] text-[12px] outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="h-[38px] bg-[#c99738] hover:bg-[#b86b77] text-white text-[10px] uppercase tracking-[0.16em] cursor-pointer"
                >
                  Create Offer
                </button>
              </form>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {offers.map((offer) => (
                  <div key={offer.id} className="bg-white border border-[#efdcdc] p-6 space-y-3">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="font-mono text-[15px] font-semibold text-[#c99738]">
                          {offer.code}
                        </p>
                        <h3 className="font-serif text-[20px]">{offer.title}</h3>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleToggleOffer(offer)}
                        className={`px-2.5 py-1 text-[9px] uppercase tracking-[0.14em] cursor-pointer ${
                          offer.active
                            ? "bg-[#e9f5ee] text-[#1f6b43]"
                            : "bg-[#f2e8ea] text-[#766669]"
                        }`}
                      >
                        {offer.active ? "Active" : "Paused"}
                      </button>
                    </div>
                    <p className="text-[12px] text-[#66575a]">
                      {offer.type === "percentage"
                        ? `${offer.value}% off`
                        : `${formatINR(offer.value)} flat off`}{" "}
                      • Min order {formatINR(offer.minOrderValue)}
                    </p>
                    <div className="flex items-center justify-between pt-3 border-t border-[#f6ecee] text-[11px] text-[#8a7579]">
                      <span>
                        Used {offer.usageCount}/{offer.usageLimit}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleDeleteOffer(offer.id)}
                        className="text-[#a13232] hover:underline cursor-pointer"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* HRMS */}
          {tab === "hrms" && (
            <div className="space-y-6">
              <form
                onSubmit={handleAddEmployee}
                className="bg-white border border-[#efdcdc] p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 items-end"
              >
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.14em] text-[#766669] mb-1">
                    Full Name *
                  </label>
                  <input
                    required
                    value={newEmp.name}
                    onChange={(e) => setNewEmp({ ...newEmp, name: e.target.value })}
                    placeholder="Farida Bano"
                    className="w-full h-[38px] px-3 border border-[#e6d5d7] text-[12px] outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.14em] text-[#766669] mb-1">
                    Role *
                  </label>
                  <input
                    required
                    value={newEmp.role}
                    onChange={(e) => setNewEmp({ ...newEmp, role: e.target.value })}
                    placeholder="Chikankari Artisan"
                    className="w-full h-[38px] px-3 border border-[#e6d5d7] text-[12px] outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.14em] text-[#766669] mb-1">
                    Phone
                  </label>
                  <input
                    value={newEmp.phone}
                    onChange={(e) => setNewEmp({ ...newEmp, phone: e.target.value })}
                    placeholder="+91 98390..."
                    className="w-full h-[38px] px-3 border border-[#e6d5d7] text-[12px] outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.14em] text-[#766669] mb-1">
                    Salary (₹/mo)
                  </label>
                  <input
                    type="number"
                    value={newEmp.monthlySalary}
                    onChange={(e) => setNewEmp({ ...newEmp, monthlySalary: e.target.value })}
                    className="w-full h-[38px] px-3 border border-[#e6d5d7] text-[12px] outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="h-[38px] bg-[#24171a] hover:bg-[#c99738] text-white text-[10px] uppercase tracking-[0.16em] cursor-pointer"
                >
                  Add Staff
                </button>
              </form>

              <div className="bg-white border border-[#efdcdc] overflow-x-auto">
                <table className="w-full text-left text-[12px]">
                  <thead className="bg-[#fcf4f5] border-b border-[#efdcdc] text-[10px] uppercase tracking-[0.14em] text-[#766669]">
                    <tr>
                      <th className="p-4">Code</th>
                      <th className="p-4">Employee / Karigar</th>
                      <th className="p-4">Department</th>
                      <th className="p-4">Phone</th>
                      <th className="p-4">Monthly Pay</th>
                      <th className="p-4">Attendance Today</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#f6ecee]">
                    {employees.map((emp) => (
                      <tr key={emp.id}>
                        <td className="p-4 font-mono text-[11px] text-[#8a7579]">{emp.empCode}</td>
                        <td className="p-4">
                          <p className="font-medium">{emp.name}</p>
                          <p className="text-[11px] text-[#766669]">{emp.role}</p>
                        </td>
                        <td className="p-4">{emp.department}</td>
                        <td className="p-4 text-[#66575a]">{emp.phone}</td>
                        <td className="p-4 font-medium">
                          {emp.monthlySalary > 0 ? formatINR(emp.monthlySalary) : "Founder"}
                        </td>
                        <td className="p-4">
                          <select
                            value={emp.attendance}
                            onChange={(e) =>
                              handleAttendance(emp.id, e.target.value as AttendanceStatus)
                            }
                            className="border border-[#e6d5d7] bg-white px-2.5 py-1.5 text-[11px] uppercase outline-none cursor-pointer"
                          >
                            {ATTENDANCE_OPTIONS.map((a) => (
                              <option key={a} value={a}>
                                {a.replace("_", " ")}
                              </option>
                            ))}
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* FRONTEND CMS */}
          {tab === "cms" && cms && (
            <form onSubmit={handleSaveCms} className="bg-white border border-[#efdcdc] p-6 md:p-8 space-y-5 max-w-[780px]">
              <h2 className="font-serif text-[24px] mb-2">Storefront Content Manager</h2>
              <div>
                <label className="block text-[10px] uppercase tracking-[0.16em] text-[#766669] mb-1.5">
                  Header Shipping Notice
                </label>
                <input
                  value={cms.announcementText}
                  onChange={(e) => setCms({ ...cms, announcementText: e.target.value })}
                  className="w-full h-[42px] px-3 border border-[#e6d5d7] text-[13px] outline-none focus:border-[#c99738]"
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase tracking-[0.16em] text-[#766669] mb-1.5">
                  Free Shipping Threshold (₹)
                </label>
                <input
                  type="number"
                  value={cms.freeShippingThreshold}
                  onChange={(e) =>
                    setCms({ ...cms, freeShippingThreshold: Number(e.target.value) })
                  }
                  className="w-full h-[42px] px-3 border border-[#e6d5d7] text-[13px] outline-none focus:border-[#c99738]"
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase tracking-[0.16em] text-[#766669] mb-1.5">
                  Editorial Banner Eyebrow
                </label>
                <input
                  value={cms.bannerEyebrow}
                  onChange={(e) => setCms({ ...cms, bannerEyebrow: e.target.value })}
                  className="w-full h-[42px] px-3 border border-[#e6d5d7] text-[13px] outline-none focus:border-[#c99738]"
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase tracking-[0.16em] text-[#766669] mb-1.5">
                  Editorial Banner Headline
                </label>
                <input
                  value={cms.bannerTitle}
                  onChange={(e) => setCms({ ...cms, bannerTitle: e.target.value })}
                  className="w-full h-[42px] px-3 border border-[#e6d5d7] text-[13px] outline-none focus:border-[#c99738]"
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase tracking-[0.16em] text-[#766669] mb-1.5">
                  Editorial Banner Subtitle
                </label>
                <textarea
                  rows={3}
                  value={cms.bannerSubtitle}
                  onChange={(e) => setCms({ ...cms, bannerSubtitle: e.target.value })}
                  className="w-full p-3 border border-[#e6d5d7] text-[13px] outline-none focus:border-[#c99738]"
                />
              </div>
              <button
                type="submit"
                className="btn-gold-shimmer px-8 py-3 bg-[#c99738] hover:bg-[#b86b77] text-white text-[11px] uppercase tracking-[0.2em] font-medium cursor-pointer"
              >
                Save Storefront Changes
              </button>
            </form>
          )}

          {/* PETPOOJA SYNC */}
          {tab === "petpooja" && ppConfig && (
            <div className="space-y-6">
              <div className="bg-white border border-[#c99738]/55 p-6 md:p-8">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#f0dfe2]">
                  <div>
                    <span
                      className={`inline-block px-2.5 py-1 text-[9px] uppercase tracking-[0.16em] font-medium mb-2 ${
                        ppConfig.mode === "live"
                          ? "bg-[#e9f5ee] text-[#1f6b43]"
                          : "bg-[#fcf4f5] text-[#b86b77] border border-[#efdcdc]"
                      }`}
                    >
                      {ppConfig.mode === "live" ? "Live Connected" : "Sandbox Mode (Ready for Keys)"}
                    </span>
                    <h2 className="font-serif text-[26px] text-[#1e1617]">
                      Petpooja Inventory Sync
                    </h2>
                    <p className="text-[12px] text-[#766669] mt-1">
                      Restaurant / Outlet ID: <strong className="text-[#1e1617]">{ppConfig.restId}</strong> • Last sync:{" "}
                      {ppConfig.lastSyncAt
                        ? new Date(ppConfig.lastSyncAt).toLocaleString("en-IN")
                        : "Never"}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handlePetpoojaSync}
                    disabled={syncing}
                    className="btn-gold-shimmer inline-flex items-center gap-2 px-7 py-3.5 bg-[#c99738] hover:bg-[#b86b77] text-white text-[11px] uppercase tracking-[0.2em] font-medium cursor-pointer disabled:opacity-60"
                  >
                    <RefreshCw className={`w-4 h-4 ${syncing ? "animate-spin" : ""}`} />
                    {syncing ? "Syncing Now..." : "Sync Inventory Now"}
                  </button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-6">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.18em] text-[#766669] mb-2">
                      Real-Time Petpooja Webhook Endpoint
                    </p>
                    <div className="flex items-center gap-2">
                      <input
                        readOnly
                        value={webhookFullUrl}
                        className="flex-1 h-[40px] px-3 bg-[#fcf6f7] border border-[#e6d5d7] font-mono text-[11px]"
                      />
                      <button
                        type="button"
                        onClick={copyWebhook}
                        className="h-[40px] px-4 border border-[#24171a] text-[10px] uppercase tracking-[0.14em] inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        {copiedWebhook ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                        {copiedWebhook ? "Copied" : "Copy"}
                      </button>
                    </div>
                  </div>

                  <div className="bg-[#fffafa] border border-[#efdcdc] p-4 text-[12px]">
                    <p className="text-[10px] uppercase tracking-[0.18em] text-[#b86b77] font-medium mb-2">
                      Required Vercel Environment Variables
                    </p>
                    <ul className="font-mono text-[11px] text-[#4b3b3e] space-y-1">
                      <li>PETPOOJA_API_KEY</li>
                      <li>PETPOOJA_API_SECRET</li>
                      <li>PETPOOJA_REST_ID</li>
                      <li>PETPOOJA_WEBHOOK_SECRET (optional)</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="bg-white border border-[#efdcdc] p-6">
                <h3 className="font-serif text-[20px] mb-4">Sync Audit Logs</h3>
                <div className="space-y-3">
                  {ppLogs.map((log) => (
                    <div key={log.id} className="p-4 bg-[#fffafa] border border-[#f0dfe2] text-[12px]">
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span className="font-medium uppercase text-[10px] tracking-[0.14em] text-[#24171a]">
                          {log.type.replace("_", " ")} • {log.itemsUpdated} item(s)
                        </span>
                        <span className="text-[10px] text-[#8a7579]">
                          {new Date(log.createdAt).toLocaleString("en-IN")}
                        </span>
                      </div>
                      <p className="text-[#4b3b3e]">{log.message}</p>
                      {log.details && (
                        <p className="text-[11px] text-[#8a7579] mt-1">{log.details}</p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[100] bg-[#24171a] text-white px-6 py-3 text-[11px] uppercase tracking-[0.16em] shadow-lg border border-[#c99738]/40">
          {toast}
        </div>
      )}
    </div>
  );
}
