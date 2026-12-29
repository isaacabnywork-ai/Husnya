"use client";

import React, { useMemo, useState, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { PRODUCTS, type CategorySlug } from "@/data/catalog";
import { ProductCard } from "@/components/ProductCard";

const CATEGORY_OPTIONS: { label: string; value: CategorySlug }[] = [
  { label: "All Pieces", value: "all" },
  { label: "Chikankari Kurtis", value: "chikankari-kurtis" },
  { label: "Kurta & Anarkali Sets", value: "kurta-sets" },
  { label: "Short Kurtis", value: "short-kurtas" },
  { label: "Sleeveless Kurtis", value: "sleeveless-kurtis" },
  { label: "Jewellery & Accessories", value: "jewellery-accessories" },
];

type SortOption = "featured" | "price-asc" | "price-desc";

function ShopContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const activeCategory = (searchParams.get("category") as CategorySlug) || "all";
  const [sortBy, setSortBy] = useState<SortOption>("featured");

  const setCategory = (cat: CategorySlug) => {
    if (cat === "all") {
      router.push("/shop");
    } else {
      router.push(`/shop?category=${cat}`);
    }
  };

  const filtered = useMemo(() => {
    const base =
      activeCategory === "all"
        ? [...PRODUCTS]
        : PRODUCTS.filter((p) => p.category === activeCategory);

    if (sortBy === "price-asc") {
      base.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-desc") {
      base.sort((a, b) => b.price - a.price);
    }
    return base;
  }, [activeCategory, sortBy]);

  return (
    <div className="max-w-[1160px] mx-auto px-6 py-16 md:py-20">
      {/* Header */}
      <div className="text-center max-w-[600px] mx-auto mb-12">
        <p className="text-[11px] uppercase tracking-[0.24em] text-[#b86b77] font-medium mb-2">
          Husnya Boutique
        </p>
        <h1 className="font-serif text-[38px] md:text-[46px] font-normal text-[#1e1617] mb-3">
          {CATEGORY_OPTIONS.find((c) => c.value === activeCategory)?.label || "Shop Collection"}
        </h1>
        <div className="w-14 h-[1.5px] bg-[#c99738] mx-auto mb-3" />
        <p className="text-[13px] font-light text-[#777777]">
          Hand-embroidered Lucknowi Chikankari, traditional handwork outfits, and curated jewellery.
        </p>
      </div>

      {/* Filter & Sort Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-t border-b border-[#eaeaea] py-4 mb-12">
        <div className="flex flex-wrap items-center gap-5">
          {CATEGORY_OPTIONS.map((opt) => {
            const active = activeCategory === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => setCategory(opt.value)}
                className={`text-[11px] uppercase tracking-[0.14em] transition-colors cursor-pointer pb-0.5 ${
                  active
                    ? "text-[#b8892a] border-b border-[#b8892a] font-medium"
                    : "text-[#666666] hover:text-[#111111]"
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <span className="text-[11px] uppercase tracking-[0.12em] text-[#777777]">
            {filtered.length} piece{filtered.length === 1 ? "" : "s"}
          </span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
            aria-label="Sort products"
            className="border border-[#e0e0e0] bg-white px-3 py-1.5 text-[11px] uppercase tracking-[0.1em] text-[#111111] outline-none cursor-pointer"
          >
            <option value="featured">Sort: Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      {/* Product Grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-16">
          <p className="font-serif text-[22px] mb-3">No pieces found in this category.</p>
          <button
            type="button"
            onClick={() => setCategory("all")}
            className="px-8 py-3 bg-[#111111] text-white text-[11px] uppercase tracking-[0.18em] cursor-pointer"
          >
            View All Pieces
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-5 md:gap-x-[30px] gap-y-12">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="max-w-[1160px] mx-auto px-6 py-24 text-center text-[12px] text-[#777]">Loading collection...</div>}>
      <ShopContent />
    </Suspense>
  );
}
