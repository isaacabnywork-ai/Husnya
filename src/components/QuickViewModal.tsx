"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { X, Heart } from "lucide-react";
import { useStore } from "./StoreProvider";
import { formatINR } from "@/data/catalog";

export function QuickViewModal() {
  const { quickViewProduct, closeQuickView, addToCart, openCart, wishlist, toggleWishlist } =
    useStore();
  const [selectedSize, setSelectedSize] = useState("");

  useEffect(() => {
    if (quickViewProduct) {
      setSelectedSize(quickViewProduct.sizes[0] || "Free Size");
    }
  }, [quickViewProduct]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeQuickView();
    };
    if (quickViewProduct) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", onKeyDown);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [quickViewProduct, closeQuickView]);

  if (!quickViewProduct) return null;

  const isWishlisted = wishlist.includes(quickViewProduct.id);

  return (
    <div
      className="fixed inset-0 z-[98] flex items-center justify-center p-4 md:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={`Quick view ${quickViewProduct.name}`}
    >
      <button
        type="button"
        aria-label="Close quick view"
        onClick={closeQuickView}
        className="absolute inset-0 bg-black/50 backdrop-blur-[2px] cursor-pointer"
      />

      <div className="relative bg-white w-full max-w-[880px] max-h-[90vh] overflow-y-auto grid grid-cols-1 md:grid-cols-2 shadow-2xl">
        <button
          type="button"
          onClick={closeQuickView}
          aria-label="Close"
          className="absolute top-4 right-4 z-10 w-9 h-9 bg-white/90 hover:bg-[#111111] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" strokeWidth={1.5} />
        </button>

        <div className="relative aspect-[3/4] md:aspect-auto md:min-h-[520px] bg-[#f5f4f0]">
          <Image
            src={quickViewProduct.images[0]}
            alt={quickViewProduct.name}
            fill
            sizes="(max-width: 768px) 100vw, 440px"
            className="object-cover object-top"
          />
        </div>

        <div className="p-7 md:p-10 flex flex-col justify-between">
          <div>
            <p className="text-[10px] uppercase tracking-[0.22em] text-[#b8892a] mb-2">
              {quickViewProduct.categoryLabel}
            </p>
            <h2 className="font-serif text-[30px] leading-tight mb-2">
              {quickViewProduct.name}
            </h2>
            <div className="flex items-center gap-3 mb-5">
              <span className="text-[16px] font-medium">
                {formatINR(quickViewProduct.price)}
              </span>
              {quickViewProduct.originalPrice && (
                <span className="text-[13px] text-[#99968f] line-through">
                  {formatINR(quickViewProduct.originalPrice)}
                </span>
              )}
            </div>
            <p className="text-[12px] text-[#6e6e6e] leading-relaxed mb-6">
              {quickViewProduct.description}
            </p>

            {/* Size Picker */}
            <div className="mb-6">
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#111111] font-medium mb-2.5">
                Select Size: <span className="text-[#6e6e6e]">{selectedSize}</span>
              </p>
              <div className="flex flex-wrap gap-2">
                {quickViewProduct.sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`min-w-[44px] px-3 py-2 text-[11px] uppercase tracking-[0.12em] border transition-colors cursor-pointer ${
                      selectedSize === size
                        ? "border-[#111111] bg-[#111111] text-white"
                        : "border-[#dfddd7] text-[#111111] hover:border-[#111111]"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <div className="text-[11px] text-[#6e6e6e] space-y-1 border-t border-[#f0eee9] pt-4 mb-6">
              <p>
                <span className="text-[#111111] font-medium">Fabric:</span>{" "}
                {quickViewProduct.fabric}
              </p>
              <p>
                <span className="text-[#111111] font-medium">Craft:</span>{" "}
                {quickViewProduct.embroidery}
              </p>
            </div>
          </div>

          <div className="space-y-2.5">
            <div className="flex gap-2.5">
              <button
                type="button"
                onClick={() => {
                  addToCart(quickViewProduct, selectedSize);
                  closeQuickView();
                  openCart();
                }}
                className="flex-1 py-3.5 bg-[#111111] text-white text-[11px] uppercase tracking-[0.22em] font-medium hover:bg-[#b8892a] transition-colors cursor-pointer"
              >
                Add to Bag
              </button>
              <button
                type="button"
                onClick={() => toggleWishlist(quickViewProduct.id, quickViewProduct.name)}
                aria-label="Toggle wishlist"
                className="w-12 border border-[#111111] flex items-center justify-center hover:bg-[#faf9f7] transition-colors cursor-pointer"
              >
                <Heart
                  className={`w-4 h-4 ${
                    isWishlisted ? "fill-[#b8892a] text-[#b8892a]" : "text-[#111111]"
                  }`}
                  strokeWidth={1.6}
                />
              </button>
            </div>
            <Link
              href={`/product/${quickViewProduct.slug}`}
              onClick={closeQuickView}
              className="block w-full text-center py-2.5 text-[10px] uppercase tracking-[0.2em] text-[#6e6e6e] hover:text-[#111111] underline underline-offset-4"
            >
              View Full Product Details
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
