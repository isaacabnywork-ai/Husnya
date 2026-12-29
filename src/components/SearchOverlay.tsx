"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { Search, X } from "lucide-react";
import { useStore } from "./StoreProvider";
import { PRODUCTS, formatINR } from "@/data/catalog";

export function SearchOverlay() {
  const { isSearchOpen, closeSearch } = useStore();
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeSearch();
    };
    if (isSearchOpen) {
      setTimeout(() => inputRef.current?.focus(), 60);
      window.addEventListener("keydown", onKeyDown);
    } else {
      setQuery("");
    }
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isSearchOpen, closeSearch]);

  if (!isSearchOpen) return null;

  const q = query.trim().toLowerCase();
  const matches = q
    ? PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.categoryLabel.toLowerCase().includes(q) ||
          p.fabric.toLowerCase().includes(q) ||
          p.embroidery.toLowerCase().includes(q)
      )
    : PRODUCTS.slice(0, 4);

  return (
    <div
      className="fixed inset-0 z-[95] bg-black/45 backdrop-blur-[2px] flex flex-col"
      role="dialog"
      aria-modal="true"
      aria-label="Search Products"
    >
      <div className="bg-white w-full border-b border-[#e8e6e2] shadow-xl">
        <div className="max-w-[1200px] mx-auto px-6 md:px-10 py-8">
          <div className="flex items-center gap-4 border-b border-[#111111] pb-3.5">
            <Search className="w-5 h-5 text-[#6e6e6e]" strokeWidth={1.5} />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search Chikankari kurtis, Anarkali sets, jhumkas..."
              className="flex-1 bg-transparent text-[15px] md:text-[18px] font-serif outline-none placeholder:text-[#9a968e]"
            />
            <button
              type="button"
              onClick={closeSearch}
              aria-label="Close search"
              className="p-1 text-[#111111] hover:text-[#b8892a] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" strokeWidth={1.5} />
            </button>
          </div>

          <div className="pt-7">
            <p className="text-[10px] uppercase tracking-[0.22em] text-[#8a867e] mb-5">
              {q ? `Showing ${matches.length} result${matches.length === 1 ? "" : "s"}` : "Popular Searches"}
            </p>
            {matches.length === 0 ? (
              <p className="text-[13px] text-[#6e6e6e] py-6">
                No pieces matched “{query}”. Try searching for “Chikankari”, “Anarkali”, “Short Kurti”, or “Jhumka”.
              </p>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
                {matches.slice(0, 4).map((product) => (
                  <Link
                    key={product.id}
                    href={`/product/${product.slug}`}
                    onClick={closeSearch}
                    className="group block"
                  >
                    <div className="relative aspect-[3/4] bg-[#f5f4f0] overflow-hidden mb-2.5">
                      <Image
                        src={product.images[0]}
                        alt={product.name}
                        fill
                        sizes="(max-width: 768px) 45vw, 25vw"
                        className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <h4 className="font-serif text-[16px] leading-snug group-hover:text-[#b8892a] transition-colors">
                      {product.name}
                    </h4>
                    <p className="text-[11px] text-[#6e6e6e] mt-0.5">{formatINR(product.price)}</p>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
      <button
        type="button"
        aria-label="Close search backdrop"
        onClick={closeSearch}
        className="flex-1 w-full cursor-pointer"
      />
    </div>
  );
}
