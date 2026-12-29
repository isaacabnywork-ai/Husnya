"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { X, Plus, Minus, Trash2, ShoppingBag } from "lucide-react";
import { useStore } from "./StoreProvider";
import { formatINR } from "@/data/catalog";

const FREE_SHIPPING_THRESHOLD = 2499;

export function CartDrawer() {
  const {
    cart,
    isCartOpen,
    closeCart,
    cartSubtotal,
    updateQuantity,
    removeFromCart,
  } = useStore();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeCart();
    };
    if (isCartOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", onKeyDown);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isCartOpen, closeCart]);

  if (!isCartOpen) return null;

  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - cartSubtotal);
  const progress = Math.min(100, (cartSubtotal / FREE_SHIPPING_THRESHOLD) * 100);

  return (
    <div className="fixed inset-0 z-[90] flex justify-end" role="dialog" aria-modal="true" aria-label="Shopping Bag">
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close shopping bag"
        onClick={closeCart}
        className="absolute inset-0 bg-black/40 backdrop-blur-[2px] cursor-pointer"
      />

      {/* Drawer Panel */}
      <div className="relative w-full max-w-[420px] bg-white h-full flex flex-col shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-[#e8e6e2]">
          <h2 className="font-serif text-[24px] tracking-[0.02em]">Your Bag</h2>
          <button
            type="button"
            onClick={closeCart}
            aria-label="Close bag"
            className="p-1 text-[#111111] hover:text-[#b8892a] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" strokeWidth={1.5} />
          </button>
        </div>

        {/* Free Shipping Bar (Soft Blush & Rose-Gold Progress) */}
        <div className="px-6 py-3.5 bg-[#fcf4f5] border-b border-[#efdcdc]">
          <p className="text-[11px] text-[#5e4a4e] mb-2">
            {remaining === 0
              ? "You have unlocked complimentary express shipping."
              : `Add ${formatINR(remaining)} more for complimentary express shipping.`}
          </p>
          <div className="w-full h-[3px] bg-[#f0dfe2]">
            <div
              className="h-full bg-gradient-to-r from-[#b86b77] to-[#c99738] transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <ShoppingBag className="w-10 h-10 text-[#d0ccc3] mb-4" strokeWidth={1.2} />
              <p className="font-serif text-[22px] text-[#111111] mb-2">Your bag is empty</p>
              <p className="text-[12px] text-[#6e6e6e] max-w-[240px] mb-6">
                Explore handcrafted Lucknowi Chikankari kurtis, festive sets, and artisan jewellery.
              </p>
              <Link
                href="/shop"
                onClick={closeCart}
                className="px-8 py-3 bg-[#111111] text-white text-[11px] uppercase tracking-[0.2em] hover:bg-[#b8892a] transition-colors"
              >
                Explore Collection
              </Link>
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={`${item.product.id}-${item.size}`}
                className="flex gap-4 pb-5 border-b border-[#f0eee9]"
              >
                <Link
                  href={`/product/${item.product.slug}`}
                  onClick={closeCart}
                  className="relative w-20 h-26 shrink-0 bg-[#f5f4f0] overflow-hidden"
                >
                  <Image
                    src={item.product.images[0]}
                    alt={item.product.name}
                    fill
                    sizes="80px"
                    className="object-cover object-top"
                  />
                </Link>
                <div className="flex-1 flex flex-col justify-between min-w-0">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <Link
                        href={`/product/${item.product.slug}`}
                        onClick={closeCart}
                        className="font-serif text-[17px] leading-snug hover:text-[#b8892a] transition-colors line-clamp-2"
                      >
                        {item.product.name}
                      </Link>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.product.id, item.size)}
                        aria-label="Remove item"
                        className="text-[#9e9a91] hover:text-[#111111] p-0.5 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" strokeWidth={1.5} />
                      </button>
                    </div>
                    <p className="text-[10px] uppercase tracking-[0.16em] text-[#8a867e] mt-1">
                      Size: {item.size}
                    </p>
                  </div>

                  <div className="flex items-center justify-between mt-3">
                    <div className="inline-flex items-center border border-[#e0ddd7]">
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(item.product.id, item.size, item.quantity - 1)
                        }
                        aria-label="Decrease quantity"
                        className="w-7 h-7 flex items-center justify-center hover:bg-[#f5f4f0] cursor-pointer"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-8 text-center text-[11px] font-medium">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(item.product.id, item.size, item.quantity + 1)
                        }
                        aria-label="Increase quantity"
                        className="w-7 h-7 flex items-center justify-center hover:bg-[#f5f4f0] cursor-pointer"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                    <span className="text-[12px] font-medium">
                      {formatINR(item.product.price * item.quantity)}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className="border-t border-[#e8e6e2] px-6 py-5 bg-white space-y-4">
            <div className="flex items-center justify-between text-[13px]">
              <span className="uppercase tracking-[0.18em] text-[11px] text-[#6e6e6e]">
                Subtotal
              </span>
              <span className="font-semibold text-[15px]">{formatINR(cartSubtotal)}</span>
            </div>
            <p className="text-[11px] text-[#8a867e]">
              Taxes included. Express dispatch from Lucknow within 24–48 hours.
            </p>
            <div className="grid grid-cols-1 gap-2.5">
              <Link
                href="/checkout"
                onClick={closeCart}
                className="btn-gold-shimmer w-full py-3.5 bg-[#24171a] text-white text-center text-[11px] uppercase tracking-[0.22em] font-medium hover:bg-[#c99738] transition-colors"
              >
                Proceed to Checkout
              </Link>
              <Link
                href="/shop"
                onClick={closeCart}
                className="w-full py-3 border border-[#24171a] text-[#24171a] text-center text-[11px] uppercase tracking-[0.22em] hover:bg-[#fcf4f5] transition-colors"
              >
                Continue Shopping
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
