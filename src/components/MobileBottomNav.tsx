"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Store, Heart, ShoppingBag, Menu, X } from "lucide-react";
import { useStore } from "./StoreProvider";

export function MobileBottomNav() {
  const pathname = usePathname();
  const { cartCount, wishlist, openCart, isMobileMenuOpen, toggleMobileMenu } =
    useStore();

  const isShop = pathname?.startsWith("/shop") || pathname?.startsWith("/product");
  const isWishlist = pathname === "/wishlist";

  return (
    <nav
      aria-label="Mobile Bottom Navigation"
      className="lg:hidden fixed bottom-0 inset-x-0 z-50 bg-white/95 backdrop-blur-md border-t border-[#efe0e2] shadow-[0_-8px_28px_rgba(36,23,26,0.08)] pb-[env(safe-area-inset-bottom)]"
    >
      <div className="grid grid-cols-5 items-center h-[68px] px-2 max-w-[560px] mx-auto">
        {/* 1. Cart (placed where Home was) */}
        <button
          type="button"
          onClick={openCart}
          className="relative flex flex-col items-center justify-center gap-1 py-1.5 text-[#5a4a4d] hover:text-[#c99738] transition-colors cursor-pointer"
        >
          <span className="relative">
            <ShoppingBag className="w-[19px] h-[19px]" strokeWidth={1.5} />
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-2 min-w-[15px] h-[15px] px-1 rounded-full bg-[#c99738] text-white text-[9px] font-semibold flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </span>
          <span className="text-[9px] uppercase tracking-[0.14em] font-medium">
            Cart
          </span>
        </button>

        {/* 2. Shop */}
        <Link
          href="/shop"
          className={`flex flex-col items-center justify-center gap-1 py-1.5 transition-colors ${
            isShop ? "text-[#c99738]" : "text-[#5a4a4d] hover:text-[#b86b77]"
          }`}
        >
          <Store className="w-[19px] h-[19px]" strokeWidth={isShop ? 2 : 1.5} />
          <span className="text-[9px] uppercase tracking-[0.14em] font-medium">
            Shop
          </span>
        </Link>

        {/* 3. Center Highlighted Circular Full Logo */}
        <div className="flex items-center justify-center">
          <Link
            href="/"
            aria-label="Husnya Home"
            className="relative -mt-7 w-[66px] h-[66px] rounded-full bg-white border-2 border-[#c99738] shadow-[0_8px_24px_rgba(201,151,56,0.32)] flex items-center justify-center p-1.5 transition-transform active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c99738]"
          >
            <span
              className="absolute inset-1 rounded-full border border-[#f4d2d7]/70 pointer-events-none"
              aria-hidden="true"
            />
            <Image
              src="/images/husnya-logo-transparent.png"
              alt="Husnya by Divya Jaiswal"
              width={56}
              height={36}
              className="w-full h-auto object-contain"
            />
          </Link>
        </div>

        {/* 4. Wishlist */}
        <Link
          href="/wishlist"
          className={`relative flex flex-col items-center justify-center gap-1 py-1.5 transition-colors ${
            isWishlist ? "text-[#b86b77]" : "text-[#5a4a4d] hover:text-[#b86b77]"
          }`}
        >
          <span className="relative">
            <Heart
              className={`w-[19px] h-[19px] ${isWishlist ? "fill-[#b86b77]" : ""}`}
              strokeWidth={isWishlist ? 2 : 1.5}
            />
            {wishlist.length > 0 && (
              <span className="absolute -top-1.5 -right-2 min-w-[15px] h-[15px] px-1 rounded-full bg-[#b86b77] text-white text-[9px] font-semibold flex items-center justify-center">
                {wishlist.length}
              </span>
            )}
          </span>
          <span className="text-[9px] uppercase tracking-[0.14em] font-medium">
            Wishlist
          </span>
        </Link>

        {/* 5. Menu (placed where Cart was) */}
        <button
          type="button"
          onClick={toggleMobileMenu}
          aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
          className={`flex flex-col items-center justify-center gap-1 py-1.5 transition-colors cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-[#c99738] ${
            isMobileMenuOpen ? "text-[#c99738]" : "text-[#5a4a4d] hover:text-[#b86b77]"
          }`}
        >
          {isMobileMenuOpen ? (
            <X className="w-[19px] h-[19px]" strokeWidth={1.8} />
          ) : (
            <Menu className="w-[19px] h-[19px]" strokeWidth={1.5} />
          )}
          <span className="text-[9px] uppercase tracking-[0.14em] font-medium">
            Menu
          </span>
        </button>
      </div>
    </nav>
  );
}
