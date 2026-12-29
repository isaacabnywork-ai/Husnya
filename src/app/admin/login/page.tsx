"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Lock, ArrowLeft } from "lucide-react";
import { OrnamentDivider } from "@/components/OrnamentDivider";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("admin@husnya.com");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Sign-in failed.");
        return;
      }
      router.push("/admin");
      router.refresh();
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#fcf4f5] bg-jaal-pattern flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-[440px] border border-[#c99738]/55 p-2.5 bg-white shadow-[0_16px_48px_rgba(36,23,26,0.10)]">
        <div className="border border-[#efdcdc] p-8 md:p-10">
          <div className="flex justify-center mb-4">
            <Image
              src="/images/husnya-logo.jpg"
              alt="Husnya Admin"
              width={150}
              height={92}
              className="h-[68px] w-auto object-contain mix-blend-multiply brightness-[1.04] contrast-[1.08]"
            />
          </div>

          <div className="text-center mb-7">
            <p className="text-[10px] uppercase tracking-[0.26em] text-[#b86b77] font-medium">
              Back-Office Console
            </p>
            <h1 className="font-serif text-[28px] text-[#1e1617] mt-1">
              Admin Sign In
            </h1>
            <OrnamentDivider />
          </div>

          {error && (
            <div className="mb-5 px-4 py-2.5 bg-[#fdf2f3] border border-[#b86b77] text-[12px] text-[#8d3845]">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-[10px] uppercase tracking-[0.16em] text-[#766669] mb-1.5">
                Admin Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full h-[44px] px-3.5 border border-[#e6d5d7] bg-white text-[13px] outline-none focus:border-[#c99738]"
              />
            </div>

            <div>
              <label className="block text-[10px] uppercase tracking-[0.16em] text-[#766669] mb-1.5">
                Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter admin password"
                className="w-full h-[44px] px-3.5 border border-[#e6d5d7] bg-white text-[13px] outline-none focus:border-[#c99738]"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-gold-shimmer w-full h-[46px] bg-[#24171a] hover:bg-[#c99738] text-white text-[11px] uppercase tracking-[0.22em] font-medium transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
            >
              <Lock className="w-3.5 h-3.5" />
              {loading ? "Signing In..." : "Sign In to Dashboard"}
            </button>
          </form>

          <p className="text-[11px] text-[#8a7579] text-center mt-5 leading-relaxed">
            Default demo login: <span className="text-[#1e1617] font-medium">admin@husnya.com</span> /{" "}
            <span className="text-[#1e1617] font-medium">husnya2026</span>
          </p>

          <div className="mt-6 pt-5 border-t border-[#f0dfe2] text-center">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.16em] text-[#766669] hover:text-[#b86b77]"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to Storefront
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
