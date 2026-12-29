"use client";

import React from "react";
import Link from "next/link";
import { Heart } from "lucide-react";
import { useStore } from "@/components/StoreProvider";
import { PRODUCTS } from "@/data/catalog";
import { ProductCard } from "@/components/ProductCard";

export default function WishlistPage() {
  const { wishlist } = useStore();
  const savedProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));

  return (
    <div className="max-w-[1160px] mx-auto px-6 py-16 md:py-20 min-h-[55vh]">
      <div className="text-center max-w-[560px] mx-auto mb-14">
        <p className="text-[11px] uppercase tracking-[0.22em] text-[#b8892a] mb-2">
          Saved Pieces
        </p>
        <h1 className="font-serif text-[38px] md:text-[44px] font-normal text-[#111111]">
          Your Wishlist
        </h1>
      </div>

      {savedProducts.length === 0 ? (
        <div className="text-center py-12 flex flex-col items-center">
          <Heart className="w-10 h-10 text-[#d4d0c8] mb-4" strokeWidth={1.2} />
          <p className="font-serif text-[22px] mb-2">Your wishlist is currently empty</p>
          <p className="text-[13px] font-light text-[#777777] mb-7 max-w-[320px]">
            Save your favourite Lucknowi Chikankari kurtis, Anarkali sets, and jewellery for later.
          </p>
          <Link
            href="/shop"
            className="px-10 py-3.5 bg-[#111111] hover:bg-[#b8892a] text-white text-[11px] uppercase tracking-[0.2em] transition-colors"
          >
            Explore Collection
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-5 md:gap-x-[30px] gap-y-12">
          {savedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
