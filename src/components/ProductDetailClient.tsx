"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Heart, Plus, Minus, Truck, ShieldCheck, Sparkles } from "lucide-react";
import { type Product, formatINR } from "@/data/catalog";
import { useStore } from "./StoreProvider";

export function ProductDetailClient({ product }: { product: Product }) {
  const { addToCart, openCart, wishlist, toggleWishlist } = useStore();
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] || "Free Size");
  const [quantity, setQuantity] = useState(1);
  const isWishlisted = wishlist.includes(product.id);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
      {/* Left Gallery */}
      <div className="lg:col-span-7 flex flex-col-reverse sm:flex-row gap-4">
        <div className="flex sm:flex-col gap-3">
          {product.images.map((img, i) => (
            <button
              key={img + i}
              type="button"
              onClick={() => setSelectedImage(i)}
              className={`relative w-20 h-24 sm:w-[88px] sm:h-[112px] overflow-hidden bg-[#efefef] border transition-colors cursor-pointer ${
                selectedImage === i ? "border-[#b8892a]" : "border-transparent"
              }`}
            >
              <Image
                src={img}
                alt={`${product.name} thumbnail ${i + 1}`}
                fill
                sizes="90px"
                className="object-cover object-top"
              />
            </button>
          ))}
        </div>

        <div className="relative flex-1 aspect-[3/4] bg-[#efefef] overflow-hidden">
          <Image
            src={product.images[selectedImage]}
            alt={product.name}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 55vw"
            className="object-cover object-top"
          />
          {product.badge && (
            <span
              className={`absolute top-4 left-4 px-3 py-1 text-[10px] uppercase tracking-[0.16em] text-white ${
                product.badge === "Sale" ? "bg-[#b8892a]" : "bg-[#6e6e6e]"
              }`}
            >
              {product.badge}
            </span>
          )}
        </div>
      </div>

      {/* Right Details */}
      <div className="lg:col-span-5 flex flex-col">
        <nav className="text-[11px] uppercase tracking-[0.14em] text-[#888888] mb-5">
          <Link href="/" className="hover:text-[#111111]">
            Home
          </Link>
          <span className="mx-2">/</span>
          <Link
            href={`/shop?category=${product.category}`}
            className="hover:text-[#111111]"
          >
            {product.categoryLabel}
          </Link>
        </nav>

        <h1 className="font-serif text-[32px] md:text-[38px] font-normal leading-[1.15] text-[#111111] mb-2">
          {product.name}
        </h1>
        <p className="text-[12px] uppercase tracking-[0.16em] text-[#888888] mb-5">
          {product.subtitle}
        </p>

        <div className="flex items-center gap-3 pb-6 border-b border-[#eaeaea] mb-6">
          {product.originalPrice && (
            <span className="text-[15px] text-[#888888] line-through font-light">
              {formatINR(product.originalPrice)}
            </span>
          )}
          <span className="text-[22px] font-normal text-[#111111]">
            {formatINR(product.price)}
          </span>
          <span className="text-[11px] text-[#777777] font-light ml-1">
            (Inclusive of all taxes)
          </span>
        </div>

        <p className="text-[14px] font-light text-[#555555] leading-[1.8] mb-7">
          {product.description}
        </p>

        {/* Color Swatches */}
        <div className="mb-6">
          <p className="text-[11px] uppercase tracking-[0.16em] text-[#111111] mb-2.5">
            Shade: <span className="text-[#777777]">{product.colors[0].name}</span>
          </p>
          <div className="flex items-center gap-2.5">
            {product.colors.map((c) => (
              <span
                key={c.name}
                title={c.name}
                className="w-6 h-6 border border-[#cccccc] p-[2px] flex"
              >
                <span className="w-full h-full" style={{ backgroundColor: c.hex }} />
              </span>
            ))}
          </div>
        </div>

        {/* Size Selection */}
        <div className="mb-7">
          <p className="text-[11px] uppercase tracking-[0.16em] text-[#111111] mb-2.5">
            Size: <span className="text-[#777777]">{selectedSize}</span>
          </p>
          <div className="flex flex-wrap gap-2">
            {product.sizes.map((size) => (
              <button
                key={size}
                type="button"
                onClick={() => setSelectedSize(size)}
                className={`min-w-[48px] px-3.5 py-2.5 text-[11px] uppercase tracking-[0.14em] border transition-colors cursor-pointer ${
                  selectedSize === size
                    ? "border-[#111111] bg-[#111111] text-white"
                    : "border-[#dfdfdf] text-[#111111] hover:border-[#111111]"
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>

        {/* Quantity & CTA */}
        <div className="flex items-stretch gap-3 mb-7">
          <div className="flex items-center border border-[#dfdfdf]">
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              aria-label="Decrease quantity"
              className="w-10 h-full flex items-center justify-center hover:bg-[#f5f5f5] cursor-pointer"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <span className="w-10 text-center text-[12px]">{quantity}</span>
            <button
              type="button"
              onClick={() => setQuantity((q) => q + 1)}
              aria-label="Increase quantity"
              className="w-10 h-full flex items-center justify-center hover:bg-[#f5f5f5] cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => {
              addToCart(product, selectedSize, quantity);
              openCart();
            }}
            className="flex-1 h-[48px] bg-[#111111] hover:bg-[#b8892a] text-white text-[11px] uppercase tracking-[0.2em] font-medium transition-colors cursor-pointer"
          >
            Add to Bag
          </button>

          <button
            type="button"
            onClick={() => toggleWishlist(product.id, product.name)}
            aria-label="Toggle wishlist"
            className="w-[48px] h-[48px] border border-[#111111] flex items-center justify-center hover:bg-[#f8f7f5] transition-colors cursor-pointer"
          >
            <Heart
              className={`w-4 h-4 ${
                isWishlisted ? "fill-[#b8892a] text-[#b8892a]" : "text-[#111111]"
              }`}
              strokeWidth={1.5}
            />
          </button>
        </div>

        {/* Guarantees */}
        <div className="grid grid-cols-3 gap-3 py-5 border-t border-b border-[#eaeaea] mb-7 text-center">
          <div className="flex flex-col items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-[#b8892a]" strokeWidth={1.5} />
            <span className="text-[10px] uppercase tracking-[0.12em] text-[#555]">
              Handcrafted
            </span>
          </div>
          <div className="flex flex-col items-center gap-1.5">
            <Truck className="w-4 h-4 text-[#b8892a]" strokeWidth={1.5} />
            <span className="text-[10px] uppercase tracking-[0.12em] text-[#555]">
              Free Shipping*
            </span>
          </div>
          <div className="flex flex-col items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-[#b8892a]" strokeWidth={1.5} />
            <span className="text-[10px] uppercase tracking-[0.12em] text-[#555]">
              Authentic Craft
            </span>
          </div>
        </div>

        {/* Craft Details */}
        <div className="space-y-4 text-[13px] font-light text-[#555555]">
          <div>
            <h3 className="text-[11px] uppercase tracking-[0.16em] text-[#111111] font-medium mb-2">
              Fabric & Embroidery
            </h3>
            <p>
              <strong className="font-normal text-[#111]">Fabric:</strong> {product.fabric}
            </p>
            <p className="mt-1">
              <strong className="font-normal text-[#111]">Embroidery:</strong> {product.embroidery}
            </p>
            <p className="mt-1">
              <strong className="font-normal text-[#111]">Occasion:</strong> {product.occasion}
            </p>
          </div>
          <div>
            <h3 className="text-[11px] uppercase tracking-[0.16em] text-[#111111] font-medium mb-2">
              Product Highlights
            </h3>
            <ul className="list-disc pl-5 space-y-1">
              {product.details.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-[11px] uppercase tracking-[0.16em] text-[#111111] font-medium mb-2">
              Care Instructions
            </h3>
            <ul className="list-disc pl-5 space-y-1">
              {product.care.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
