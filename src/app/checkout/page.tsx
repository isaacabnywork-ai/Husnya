"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  CheckCircle2,
  Lock,
  ShieldCheck,
  Sparkles,
  Truck,
  Tag,
  ArrowLeft,
  CreditCard,
  Smartphone,
  Banknote,
  Building2,
} from "lucide-react";
import { useStore } from "@/components/StoreProvider";
import { OrnamentDivider } from "@/components/OrnamentDivider";
import { formatINR } from "@/data/catalog";

const INDIAN_STATES = [
  "Uttar Pradesh",
  "Delhi",
  "Maharashtra",
  "Karnataka",
  "Tamil Nadu",
  "Gujarat",
  "Rajasthan",
  "West Bengal",
  "Telangana",
  "Punjab",
  "Haryana",
  "Kerala",
  "Madhya Pradesh",
  "Bihar",
  "Assam",
  "Odisha",
  "Other",
];

type PaymentMethod = "upi" | "card" | "netbanking" | "cod";
type ShippingMethod = "standard" | "express";

export default function CheckoutPage() {
  const { cart, cartSubtotal, clearCart } = useStore();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [landmark, setLandmark] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("Uttar Pradesh");
  const [pincode, setPincode] = useState("");
  const [giftNote, setGiftNote] = useState("");

  const [shippingMethod, setShippingMethod] = useState<ShippingMethod>("standard");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("upi");
  const [upiId, setUpiId] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvv, setCardCvv] = useState("");

  const [promoInput, setPromoInput] = useState("");
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  const [promoError, setPromoError] = useState<string | null>(null);

  const [error, setError] = useState<string | null>(null);
  const [orderPlaced, setOrderPlaced] = useState<{
    orderId: string;
    total: number;
    email: string;
    name: string;
    city: string;
    state: string;
    payment: PaymentMethod;
  } | null>(null);

  const freeShippingEligible = cartSubtotal >= 2499;
  const shippingFee =
    shippingMethod === "express" ? 199 : freeShippingEligible ? 0 : 149;
  const discountAmount = appliedPromo === "HUSNYA10" ? Math.round(cartSubtotal * 0.1) : 0;
  const codFee = paymentMethod === "cod" ? 49 : 0;
  const grandTotal = Math.max(0, cartSubtotal - discountAmount + shippingFee + codFee);

  const handleApplyPromo = async () => {
    const code = promoInput.trim().toUpperCase();
    if (!code) return;
    try {
      const res = await fetch("/api/offers/validate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code, subtotal: cartSubtotal }),
      });
      const data = await res.json();
      if (res.ok && data.valid) {
        setAppliedPromo(data.code);
        setPromoError(null);
      } else {
        setAppliedPromo(null);
        setPromoError(data.error || "Invalid code. Try HUSNYA10 for 10% off.");
      }
    } catch {
      if (code === "HUSNYA10") {
        setAppliedPromo("HUSNYA10");
        setPromoError(null);
      } else {
        setPromoError("Could not validate promo code.");
      }
    }
  };

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !phone.trim() || !address.trim() || !city.trim() || !pincode.trim()) {
      setError("Please fill in all required contact and shipping fields.");
      return;
    }
    if (!/^\d{6}$/.test(pincode.trim())) {
      setError("Please enter a valid 6-digit Indian PIN code.");
      return;
    }
    setError(null);

    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName: fullName.trim(),
          customerEmail: email.trim(),
          customerPhone: phone.trim(),
          shippingAddress: address.trim(),
          landmark: landmark.trim() || undefined,
          city: city.trim(),
          state,
          pincode: pincode.trim(),
          giftNote: giftNote.trim() || undefined,
          shippingMethod,
          paymentMethod,
          promoCode: appliedPromo || undefined,
          items: cart.map((item) => ({
            productId: item.product.id,
            name: item.product.name,
            size: item.size,
            quantity: item.quantity,
            unitPrice: item.product.price,
            image: item.product.images[0],
          })),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to place order right now.");
        return;
      }

      setOrderPlaced({
        orderId: data.order.id,
        total: data.order.total,
        email: data.order.customerEmail,
        name: data.order.customerName,
        city: data.order.city,
        state: data.order.state,
        payment: data.order.paymentMethod,
      });
      clearCart();
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch {
      setError("Network error while placing order. Please try again.");
    }
  };

  if (orderPlaced) {
    return (
      <div className="max-w-[780px] mx-auto px-6 py-20">
        <div className="border border-[#c99738]/60 p-2.5 bg-white shadow-[0_12px_40px_rgba(184,107,119,0.08)]">
          <div className="border border-[#efdcdc] bg-[#fffafa] px-8 py-14 text-center">
            <div className="w-16 h-16 mx-auto mb-5 rounded-full bg-[#fcf4f5] border border-[#c99738]/60 flex items-center justify-center">
              <CheckCircle2 className="w-8 h-8 text-[#c99738]" strokeWidth={1.5} />
            </div>
            <p className="text-[11px] uppercase tracking-[0.26em] text-[#b86b77] font-medium mb-2">
              Order Confirmed
            </p>
            <h1 className="font-serif text-[36px] md:text-[42px] font-normal text-[#1e1617]">
              Thank You, {orderPlaced.name.split(" ")[0]}
            </h1>
            <OrnamentDivider />
            <p className="text-[14px] font-light text-[#66575a] max-w-[480px] mx-auto leading-relaxed mb-8">
              Your handcrafted Husnya order has been received. We have sent a confirmation summary to{" "}
              <span className="text-[#1e1617] font-normal">{orderPlaced.email}</span>.
            </p>

            <div className="max-w-[460px] mx-auto bg-white border border-[#efdcdc] p-6 text-left space-y-3 text-[13px] mb-10">
              <div className="flex justify-between">
                <span className="text-[#766669]">Order Number</span>
                <span className="font-medium text-[#1e1617] tracking-[0.06em]">
                  {orderPlaced.orderId}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#766669]">Destination</span>
                <span className="text-[#1e1617]">
                  {orderPlaced.city}, {orderPlaced.state}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#766669]">Payment Method</span>
                <span className="text-[#1e1617] uppercase">{orderPlaced.payment}</span>
              </div>
              <div className="flex justify-between pt-3 border-t border-[#f0dfe2]">
                <span className="font-medium text-[#1e1617]">Total Paid / Payable</span>
                <span className="font-semibold text-[#b86b77]">
                  {formatINR(orderPlaced.total)}
                </span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link
                href="/shop"
                className="btn-gold-shimmer px-10 py-3.5 bg-[#c99738] hover:bg-[#b86b77] text-white text-[11px] uppercase tracking-[0.2em] font-medium transition-colors"
              >
                Continue Shopping
              </Link>
              <Link
                href="/"
                className="px-10 py-3.5 border border-[#1e1617] text-[#1e1617] hover:bg-[#fcf4f5] text-[11px] uppercase tracking-[0.2em] transition-colors"
              >
                Back to Home
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="max-w-[640px] mx-auto px-6 py-24 text-center">
        <p className="text-[11px] uppercase tracking-[0.26em] text-[#b86b77] font-medium mb-2">
          Checkout
        </p>
        <h1 className="font-serif text-[36px] text-[#1e1617] mb-3">
          Your Shopping Bag is Empty
        </h1>
        <OrnamentDivider />
        <p className="text-[13px] font-light text-[#766669] mb-8">
          Add your favourite Lucknowi Chikankari kurtis, Anarkali sets, or jewellery to proceed to checkout.
        </p>
        <Link
          href="/shop"
          className="btn-gold-shimmer inline-block px-10 py-3.5 bg-[#24171a] hover:bg-[#c99738] text-white text-[11px] uppercase tracking-[0.2em] transition-colors"
        >
          Explore Collection
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-[#fffafa] min-h-screen">
      <div className="max-w-[1160px] mx-auto px-6 py-12 md:py-16">
        {/* Header */}
        <div className="mb-10">
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-[#766669] hover:text-[#b86b77] transition-colors mb-4"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Continue Shopping
          </Link>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-[#efdcdc] pb-5">
            <div>
              <p className="text-[10px] uppercase tracking-[0.26em] text-[#b86b77] font-medium mb-1">
                Husnya Boutique
              </p>
              <h1 className="font-serif text-[34px] md:text-[42px] font-normal text-[#1e1617]">
                Secure Checkout
              </h1>
            </div>
            <p className="inline-flex items-center gap-1.5 text-[11px] text-[#766669]">
              <Lock className="w-3.5 h-3.5 text-[#c99738]" />
              256-bit Encrypted Checkout
            </p>
          </div>
        </div>

        <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Column: Details & Payment */}
          <div className="lg:col-span-7 space-y-8">
            {error && (
              <div className="bg-[#fdf2f3] border border-[#b86b77] px-5 py-3 text-[12px] text-[#8d3845]">
                {error}
              </div>
            )}

            {/* 1. Contact Info */}
            <section className="bg-white border border-[#efdcdc] p-6 md:p-8">
              <h2 className="font-serif text-[22px] text-[#1e1617] mb-5 flex items-center gap-2.5">
                <span className="w-6 h-6 text-[11px] font-sans bg-[#fcf4f5] border border-[#c99738] text-[#b86b77] flex items-center justify-center">
                  1
                </span>
                Contact Details
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-[10px] uppercase tracking-[0.16em] text-[#766669] mb-1.5">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Ananya Sharma"
                    className="w-full h-[44px] px-3.5 border border-[#e6d5d7] bg-white text-[13px] outline-none focus:border-[#c99738] transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.16em] text-[#766669] mb-1.5">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full h-[44px] px-3.5 border border-[#e6d5d7] bg-white text-[13px] outline-none focus:border-[#c99738] transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.16em] text-[#766669] mb-1.5">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full h-[44px] px-3.5 border border-[#e6d5d7] bg-white text-[13px] outline-none focus:border-[#c99738] transition-colors"
                  />
                </div>
              </div>
            </section>

            {/* 2. Shipping Address */}
            <section className="bg-white border border-[#efdcdc] p-6 md:p-8">
              <h2 className="font-serif text-[22px] text-[#1e1617] mb-5 flex items-center gap-2.5">
                <span className="w-6 h-6 text-[11px] font-sans bg-[#fcf4f5] border border-[#c99738] text-[#b86b77] flex items-center justify-center">
                  2
                </span>
                Shipping Address
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-[10px] uppercase tracking-[0.16em] text-[#766669] mb-1.5">
                    Street Address / House No. *
                  </label>
                  <input
                    type="text"
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="House / Flat No., Building, Street"
                    className="w-full h-[44px] px-3.5 border border-[#e6d5d7] bg-white text-[13px] outline-none focus:border-[#c99738] transition-colors"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-[10px] uppercase tracking-[0.16em] text-[#766669] mb-1.5">
                    Landmark / Apartment (Optional)
                  </label>
                  <input
                    type="text"
                    value={landmark}
                    onChange={(e) => setLandmark(e.target.value)}
                    placeholder="Near Hazratganj Market"
                    className="w-full h-[44px] px-3.5 border border-[#e6d5d7] bg-white text-[13px] outline-none focus:border-[#c99738] transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.16em] text-[#766669] mb-1.5">
                    City *
                  </label>
                  <input
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Lucknow"
                    className="w-full h-[44px] px-3.5 border border-[#e6d5d7] bg-white text-[13px] outline-none focus:border-[#c99738] transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.16em] text-[#766669] mb-1.5">
                    State *
                  </label>
                  <select
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                    className="w-full h-[44px] px-3 border border-[#e6d5d7] bg-white text-[13px] outline-none focus:border-[#c99738] cursor-pointer"
                  >
                    {INDIAN_STATES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.16em] text-[#766669] mb-1.5">
                    PIN Code *
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={6}
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value.replace(/\D/g, ""))}
                    placeholder="226001"
                    className="w-full h-[44px] px-3.5 border border-[#e6d5d7] bg-white text-[13px] outline-none focus:border-[#c99738] transition-colors"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-[10px] uppercase tracking-[0.16em] text-[#766669] mb-1.5">
                    Complimentary Gift Message (Optional)
                  </label>
                  <textarea
                    rows={2}
                    value={giftNote}
                    onChange={(e) => setGiftNote(e.target.value)}
                    placeholder="Add a handwritten note for festive gifting..."
                    className="w-full p-3 border border-[#e6d5d7] bg-white text-[13px] outline-none focus:border-[#c99738] resize-none"
                  />
                </div>
              </div>
            </section>

            {/* 3. Delivery Speed */}
            <section className="bg-white border border-[#efdcdc] p-6 md:p-8">
              <h2 className="font-serif text-[22px] text-[#1e1617] mb-5 flex items-center gap-2.5">
                <span className="w-6 h-6 text-[11px] font-sans bg-[#fcf4f5] border border-[#c99738] text-[#b86b77] flex items-center justify-center">
                  3
                </span>
                Delivery Method
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => setShippingMethod("standard")}
                  className={`p-4 text-left border transition-colors cursor-pointer ${
                    shippingMethod === "standard"
                      ? "border-[#c99738] bg-[#fcf4f5]"
                      : "border-[#e6d5d7] hover:border-[#c99738]/60"
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[12px] font-medium uppercase tracking-[0.12em]">
                      Standard Delivery
                    </span>
                    <span className="text-[12px] font-medium text-[#b86b77]">
                      {freeShippingEligible ? "FREE" : formatINR(149)}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#766669]">4–6 business days across India</p>
                </button>
                <button
                  type="button"
                  onClick={() => setShippingMethod("express")}
                  className={`p-4 text-left border transition-colors cursor-pointer ${
                    shippingMethod === "express"
                      ? "border-[#c99738] bg-[#fcf4f5]"
                      : "border-[#e6d5d7] hover:border-[#c99738]/60"
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[12px] font-medium uppercase tracking-[0.12em]">
                      Express Air
                    </span>
                    <span className="text-[12px] font-medium text-[#b86b77]">
                      {formatINR(199)}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#766669]">2–3 business days priority dispatch</p>
                </button>
              </div>
            </section>

            {/* 4. Payment Method */}
            <section className="bg-white border border-[#efdcdc] p-6 md:p-8">
              <h2 className="font-serif text-[22px] text-[#1e1617] mb-5 flex items-center gap-2.5">
                <span className="w-6 h-6 text-[11px] font-sans bg-[#fcf4f5] border border-[#c99738] text-[#b86b77] flex items-center justify-center">
                  4
                </span>
                Payment Method
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-5">
                {[
                  { id: "upi" as PaymentMethod, label: "UPI / QR", icon: Smartphone },
                  { id: "card" as PaymentMethod, label: "Card", icon: CreditCard },
                  { id: "netbanking" as PaymentMethod, label: "Net Banking", icon: Building2 },
                  { id: "cod" as PaymentMethod, label: "COD (+₹49)", icon: Banknote },
                ].map((opt) => {
                  const Icon = opt.icon;
                  const active = paymentMethod === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setPaymentMethod(opt.id)}
                      className={`p-3.5 border flex flex-col items-center gap-2 text-[11px] uppercase tracking-[0.12em] transition-colors cursor-pointer ${
                        active
                          ? "border-[#c99738] bg-[#fcf4f5] text-[#1e1617] font-medium"
                          : "border-[#e6d5d7] text-[#766669] hover:border-[#c99738]/60"
                      }`}
                    >
                      <Icon className={`w-4 h-4 ${active ? "text-[#b86b77]" : ""}`} strokeWidth={1.5} />
                      {opt.label}
                    </button>
                  );
                })}
              </div>

              {paymentMethod === "upi" && (
                <div className="bg-[#fffafa] border border-[#efdcdc] p-4">
                  <label className="block text-[10px] uppercase tracking-[0.16em] text-[#766669] mb-1.5">
                    UPI ID (Optional for demo)
                  </label>
                  <input
                    type="text"
                    value={upiId}
                    onChange={(e) => setUpiId(e.target.value)}
                    placeholder="yourname@okaxis"
                    className="w-full h-[42px] px-3 border border-[#e6d5d7] bg-white text-[13px] outline-none focus:border-[#c99738]"
                  />
                </div>
              )}

              {paymentMethod === "card" && (
                <div className="bg-[#fffafa] border border-[#efdcdc] p-4 grid grid-cols-2 gap-3">
                  <div className="col-span-2">
                    <label className="block text-[10px] uppercase tracking-[0.16em] text-[#766669] mb-1.5">
                      Card Number
                    </label>
                    <input
                      type="text"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      placeholder="1234 5678 9012 3456"
                      className="w-full h-[42px] px-3 border border-[#e6d5d7] bg-white text-[13px] outline-none focus:border-[#c99738]"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.16em] text-[#766669] mb-1.5">
                      Expiry (MM/YY)
                    </label>
                    <input
                      type="text"
                      value={cardExpiry}
                      onChange={(e) => setCardExpiry(e.target.value)}
                      placeholder="09/29"
                      className="w-full h-[42px] px-3 border border-[#e6d5d7] bg-white text-[13px] outline-none focus:border-[#c99738]"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.16em] text-[#766669] mb-1.5">
                      CVV
                    </label>
                    <input
                      type="password"
                      maxLength={4}
                      value={cardCvv}
                      onChange={(e) => setCardCvv(e.target.value)}
                      placeholder="•••"
                      className="w-full h-[42px] px-3 border border-[#e6d5d7] bg-white text-[13px] outline-none focus:border-[#c99738]"
                    />
                  </div>
                </div>
              )}

              {paymentMethod === "netbanking" && (
                <div className="bg-[#fffafa] border border-[#efdcdc] p-4 text-[12px] text-[#66575a]">
                  All major Indian banks supported (HDFC, ICICI, SBI, Axis, Kotak). You will be redirected securely after placing the order.
                </div>
              )}

              {paymentMethod === "cod" && (
                <div className="bg-[#fffafa] border border-[#efdcdc] p-4 text-[12px] text-[#66575a]">
                  Pay in cash or UPI upon delivery. A nominal ₹49 cash-handling fee applies.
                </div>
              )}
            </section>
          </div>

          {/* Right Column: Sticky Order Summary */}
          <aside className="lg:col-span-5">
            <div className="sticky top-[80px] bg-white border border-[#c99738]/45 p-6 md:p-8 shadow-[0_8px_28px_rgba(184,107,119,0.06)]">
              <h2 className="font-serif text-[24px] text-[#1e1617] pb-4 border-b border-[#f0dfe2] mb-5">
                Order Summary
              </h2>

              <div className="space-y-4 max-h-[300px] overflow-y-auto pr-1 mb-6">
                {cart.map((item) => (
                  <div
                    key={`${item.product.id}-${item.size}`}
                    className="flex gap-3.5 pb-4 border-b border-[#f6ecee]"
                  >
                    <div className="relative w-16 h-20 bg-[#faf3f4] shrink-0 overflow-hidden">
                      <Image
                        src={item.product.images[0]}
                        alt={item.product.name}
                        fill
                        sizes="64px"
                        className="object-cover object-top"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-serif text-[16px] text-[#1e1617] leading-snug line-clamp-1">
                        {item.product.name}
                      </h3>
                      <p className="text-[10px] uppercase tracking-[0.14em] text-[#8a7579] mt-0.5">
                        Size: {item.size} • Qty: {item.quantity}
                      </p>
                      <p className="text-[12px] font-medium text-[#b86b77] mt-1">
                        {formatINR(item.product.price * item.quantity)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Promo Code */}
              <div className="mb-6">
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag className="w-3.5 h-3.5 text-[#b86b77] absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={promoInput}
                      onChange={(e) => setPromoInput(e.target.value)}
                      placeholder="Promo code (try HUSNYA10)"
                      className="w-full h-[40px] pl-9 pr-3 border border-[#e6d5d7] text-[12px] uppercase outline-none focus:border-[#c99738]"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={handleApplyPromo}
                    className="px-5 h-[40px] border border-[#24171a] text-[#24171a] hover:bg-[#24171a] hover:text-white text-[10px] uppercase tracking-[0.16em] transition-colors cursor-pointer"
                  >
                    Apply
                  </button>
                </div>
                {promoError && (
                  <p className="text-[11px] text-[#b86b77] mt-1.5">{promoError}</p>
                )}
                {appliedPromo && (
                  <p className="text-[11px] text-[#c99738] font-medium mt-1.5">
                    ✓ Code {appliedPromo} applied — 10% savings!
                  </p>
                )}
              </div>

              {/* Totals */}
              <div className="space-y-2.5 text-[13px] pb-5 border-b border-[#f0dfe2]">
                <div className="flex justify-between text-[#66575a]">
                  <span>Subtotal</span>
                  <span>{formatINR(cartSubtotal)}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-[#c99738]">
                    <span>Discount ({appliedPromo})</span>
                    <span>-{formatINR(discountAmount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-[#66575a]">
                  <span>Shipping</span>
                  <span className={shippingFee === 0 ? "text-[#b86b77] font-medium" : ""}>
                    {shippingFee === 0 ? "FREE" : formatINR(shippingFee)}
                  </span>
                </div>
                {codFee > 0 && (
                  <div className="flex justify-between text-[#66575a]">
                    <span>COD Handling Fee</span>
                    <span>{formatINR(codFee)}</span>
                  </div>
                )}
              </div>

              <div className="flex items-center justify-between py-5">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[#766669]">
                    Total Payable
                  </p>
                  <p className="text-[10px] text-[#8a7579]">Inclusive of all taxes (GST)</p>
                </div>
                <span className="font-serif text-[26px] text-[#1e1617]">
                  {formatINR(grandTotal)}
                </span>
              </div>

              <button
                type="submit"
                className="btn-gold-shimmer w-full h-[50px] bg-[#c99738] hover:bg-[#b86b77] text-white text-[11px] uppercase tracking-[0.22em] font-medium transition-colors cursor-pointer"
              >
                Place Order • {formatINR(grandTotal)}
              </button>

              {/* Trust Strip */}
              <div className="grid grid-cols-3 gap-2 pt-6 mt-6 border-t border-[#f0dfe2] text-center">
                <div className="flex flex-col items-center gap-1">
                  <Sparkles className="w-4 h-4 text-[#c99738]" strokeWidth={1.4} />
                  <span className="text-[9px] uppercase tracking-[0.1em] text-[#766669]">
                    Handcrafted
                  </span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <Truck className="w-4 h-4 text-[#c99738]" strokeWidth={1.4} />
                  <span className="text-[9px] uppercase tracking-[0.1em] text-[#766669]">
                    Fast Dispatch
                  </span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <ShieldCheck className="w-4 h-4 text-[#c99738]" strokeWidth={1.4} />
                  <span className="text-[9px] uppercase tracking-[0.1em] text-[#766669]">
                    Easy Exchange
                  </span>
                </div>
              </div>
            </div>
          </aside>
        </form>
      </div>
    </div>
  );
}
