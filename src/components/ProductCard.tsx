"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Heart, Eye, ShoppingCart } from "lucide-react";
import { type Product, formatINR } from "@/data/catalog";
import { useStore } from "./StoreProvider";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { wishlist, toggleWishlist, addToCart, openQuickView, openCart } = useStore();
  const isWishlisted = wishlist.includes(product.id);
  const secondaryImage = product.images[1] || product.images[0];

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, product.sizes[0]);
    openCart();
  };

  const handleQuickView = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    openQuickView(product);
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product.id, product.name);
  };

  return (
    <article className="group flex flex-col">
      {/* Studio Portrait Image Container (blush tint backdrop, 0px corners) */}
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#faf3f4] mb-4 border border-[#f3e6e7]">
        <Link href={`/product/${product.slug}`} className="block w-full h-full">
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover object-top transition-all duration-700 group-hover:opacity-0 group-hover:scale-105"
          />
          <Image
            src={secondaryImage}
            alt={`${product.name} alternate view`}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover object-top opacity-0 transition-all duration-700 group-hover:opacity-100 group-hover:scale-105"
          />
        </Link>

        {/* Sharp 0px Rectangular Badge (Rose & Antique Gold) */}
        {product.badge && (
          <span
            className={`absolute top-3 left-3 px-2.5 py-1 text-[10px] uppercase tracking-[0.14em] font-medium text-white ${
              product.badge === "Sale"
                ? "bg-[#b86b77]"
                : product.badge === "Bestseller"
                ? "bg-[#c99738]"
                : "bg-[#24171a]"
            }`}
          >
            {product.badge}
          </span>
        )}

        {/* Grayson 3-Zone Translucent Bottom Hover Action Bar */}
        <div className="absolute inset-x-0 bottom-0 h-[42px] bg-[#24171a]/80 text-white opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 flex items-stretch">
          <button
            type="button"
            onClick={handleQuickAdd}
            className="flex-1 flex items-center justify-center gap-2 text-[10px] uppercase tracking-[0.14em] hover:bg-[#c99738] transition-colors cursor-pointer"
          >
            <ShoppingCart className="w-3.5 h-3.5" strokeWidth={1.5} />
            Add to Bag
          </button>
          <button
            type="button"
            onClick={handleWishlist}
            aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
            className="w-[44px] border-l border-white/20 flex items-center justify-center hover:bg-[#b86b77] transition-colors cursor-pointer"
          >
            <Heart
              className={`w-3.5 h-3.5 ${isWishlisted ? "fill-[#f4b6c2] text-[#f4b6c2]" : "text-white"}`}
              strokeWidth={1.5}
            />
          </button>
          <button
            type="button"
            onClick={handleQuickView}
            aria-label={`Quick view ${product.name}`}
            className="w-[44px] border-l border-white/20 flex items-center justify-center hover:bg-black/30 transition-colors cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5" strokeWidth={1.5} />
          </button>
        </div>
      </div>

      {/* Left-aligned Title & Inline Price (exact Grayson card alignment) */}
      <div className="text-left">
        <Link
          href={`/product/${product.slug}`}
          className="block font-serif text-[17px] leading-[1.35] text-[#1e1617] hover:text-[#c99738] transition-colors mb-1"
        >
          {product.name}
        </Link>
        <div className="flex items-center gap-2 text-[13px] font-light">
          {product.originalPrice && product.originalPrice > product.price && (
            <span className="text-[#9e8e91] line-through">
              {formatINR(product.originalPrice)}
            </span>
          )}
          <span className="text-[#b86b77] font-medium">
            {formatINR(product.price)}
          </span>
        </div>
      </div>
    </article>
  );
}
