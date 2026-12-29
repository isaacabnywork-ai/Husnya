"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  Search,
  Heart,
  ShoppingBag,
  Home,
  Instagram,
  ChevronDown,
  ArrowRight,
} from "lucide-react";
import { useStore } from "./StoreProvider";
import { BRAND_INFO, PRODUCTS, formatINR, type Product } from "@/data/catalog";

interface NavItem {
  label: string;
  href: string;
  megaKey?: "shop" | "chikankari" | "kurta-sets" | "jewellery";
}

const NAV_LINKS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop", megaKey: "shop" },
  { label: "Chikankari", href: "/shop?category=chikankari-kurtis", megaKey: "chikankari" },
  { label: "Kurta Sets", href: "/shop?category=kurta-sets", megaKey: "kurta-sets" },
  { label: "Jewellery", href: "/shop?category=jewellery-accessories", megaKey: "jewellery" },
  { label: "Our Story", href: "/about" },
];

function getMegaConfig(key: NonNullable<NavItem["megaKey"]>): {
  title: string;
  subtitle: string;
  viewAllHref: string;
  viewAllLabel: string;
  products: Product[];
  links: { label: string; href: string }[];
} {
  switch (key) {
    case "shop":
      return {
        title: "Shop All Collections",
        subtitle: "Explore our bestselling Lucknowi handwork & jewellery.",
        viewAllHref: "/shop",
        viewAllLabel: "View All Pieces",
        products: PRODUCTS.filter((p) => p.featured).slice(0, 4),
        links: [
          { label: "All Pieces", href: "/shop" },
          { label: "Chikankari Kurtis", href: "/shop?category=chikankari-kurtis" },
          { label: "Kurta & Anarkali Sets", href: "/shop?category=kurta-sets" },
          { label: "Short Kurtis", href: "/shop?category=short-kurtas" },
          { label: "Sleeveless Kurtis", href: "/shop?category=sleeveless-kurtis" },
          { label: "Jewellery & Accessories", href: "/shop?category=jewellery-accessories" },
        ],
      };
    case "chikankari":
      return {
        title: "Lucknowi Chikankari",
        subtitle: "Airy mulmul cotton & delicate white resham embroidery.",
        viewAllHref: "/shop?category=chikankari-kurtis",
        viewAllLabel: "Shop All Chikankari",
        products: PRODUCTS.filter(
          (p) =>
            p.category === "chikankari-kurtis" ||
            p.category === "sleeveless-kurtis" ||
            p.category === "short-kurtas"
        ).slice(0, 4),
        links: [
          { label: "Long Chikankari Kurtis", href: "/shop?category=chikankari-kurtis" },
          { label: "Sleeveless Kurtis", href: "/shop?category=sleeveless-kurtis" },
          { label: "Short Kurtis", href: "/shop?category=short-kurtas" },
          { label: "View All Kurtis", href: "/shop" },
        ],
      };
    case "kurta-sets":
      return {
        title: "Kurta & Anarkali Sets",
        subtitle: "Graceful festive silhouettes crafted for celebrations.",
        viewAllHref: "/shop?category=kurta-sets",
        viewAllLabel: "Shop All Kurta Sets",
        products: [
          ...PRODUCTS.filter((p) => p.category === "kurta-sets"),
          ...PRODUCTS.filter((p) => p.slug === "noor-chikankari-kurta-palazzo-set"),
          ...PRODUCTS.filter((p) => p.slug === "dusty-rose-lucknowi-chikankari-kurta"),
        ].slice(0, 4),
        links: [
          { label: "Anarkali Sets", href: "/shop?category=kurta-sets" },
          { label: "2-Piece Handwork Sets", href: "/shop?category=kurta-sets" },
          { label: "Kurta & Palazzo Sets", href: "/shop?category=chikankari-kurtis" },
        ],
      };
    case "jewellery":
      return {
        title: "Jewellery & Accessories",
        subtitle: "Heirloom jhumkas & hand-embroidered finishing touches.",
        viewAllHref: "/shop?category=jewellery-accessories",
        viewAllLabel: "Shop All Jewellery",
        products: [
          ...PRODUCTS.filter((p) => p.category === "jewellery-accessories"),
          ...PRODUCTS.filter((p) => p.slug === "dusty-rose-lucknowi-chikankari-kurta"),
          ...PRODUCTS.filter((p) => p.slug === "ivory-floral-handwork-short-kurti"),
        ].slice(0, 4),
        links: [
          { label: "Oxidized Silver Jhumkas", href: "/shop?category=jewellery-accessories" },
          { label: "Chikankari Scrunchies", href: "/shop?category=jewellery-accessories" },
          { label: "Festive Pairing Edits", href: "/shop" },
        ],
      };
  }
}

export function Header() {
  const pathname = usePathname();
  const {
    cartCount,
    wishlist,
    openCart,
    openSearch,
    isMobileMenuOpen,
    closeMobileMenu,
  } = useStore();
  const [mobileScrolled, setMobileScrolled] = useState(false);
  const [expandedMobileMenu, setExpandedMobileMenu] = useState<string | null>(null);
  const [activeMega, setActiveMega] = useState<NavItem["megaKey"] | null>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const isHome = pathname === "/";
  const isMobileTransparent = isHome && !mobileScrolled && !isMobileMenuOpen;

  useEffect(() => {
    const onScroll = () => setMobileScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    closeMobileMenu();
    setActiveMega(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveMega(null);
        closeMobileMenu();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [closeMobileMenu]);

  const handleOpenMega = (key?: NavItem["megaKey"]) => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setActiveMega(key || null);
  };

  const handleScheduleClose = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    closeTimerRef.current = setTimeout(() => {
      setActiveMega(null);
    }, 130);
  };

  const currentMega = activeMega ? getMegaConfig(activeMega) : null;

  return (
    <>
      {/* 1. Top Soft Blush & Gold Utility Bar */}
      <div className="hidden lg:block w-full bg-gradient-to-r from-[#24171a] via-[#341f24] to-[#24171a] text-white h-[40px] border-b border-[#c99738]/30">
        <div className="max-w-[1160px] mx-auto px-6 h-full flex items-center justify-end gap-6 text-[11px] tracking-[0.06em]">
          <a
            href={BRAND_INFO.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="text-[#f4dce0] hover:text-[#e7c980] transition-colors inline-flex items-center gap-1.5"
          >
            <Instagram className="w-3.5 h-3.5" strokeWidth={1.5} />
            <span className="text-[10px] uppercase tracking-[0.14em]">
              {BRAND_INFO.instagramHandle}
            </span>
          </a>
          <Link
            href="#newsletter"
            className="text-[#f4dce0] hover:text-[#e7c980] transition-colors text-[11px]"
          >
            Newsletter
          </Link>
          <Link
            href="/admin"
            className="text-[#f4dce0]/85 hover:text-[#e7c980] transition-colors text-[11px]"
          >
            Admin
          </Link>
          <Link
            href="/wishlist"
            aria-label={`Wishlist (${wishlist.length})`}
            className="inline-flex items-center gap-1.5 text-[#e7c980] hover:text-[#f4b6c2] transition-colors"
          >
            <Heart className="w-3.5 h-3.5 fill-current" strokeWidth={1.5} />
            {wishlist.length > 0 && <span className="text-[10px]">{wishlist.length}</span>}
          </Link>
        </div>
      </div>

      {/* 2. Main Logo Row (Transparent floating overlay on mobile homepage; unchanged on desktop) */}
      <div
        className={`w-full transition-all duration-300 z-50 ${
          isHome ? "fixed top-0 inset-x-0 lg:static" : "sticky top-0 lg:static"
        } ${
          isMobileTransparent
            ? "bg-gradient-to-b from-black/40 via-black/15 to-transparent lg:from-[#fffafa] lg:via-[#fffdfd] lg:to-white"
            : "bg-white/90 backdrop-blur-md border-b border-[#efe3e3] lg:border-b-0 lg:bg-gradient-to-b lg:from-[#fffafa] lg:via-[#fffdfd] lg:to-white lg:backdrop-blur-none"
        }`}
      >
        <div className="max-w-[1160px] mx-auto px-5 md:px-6 h-[68px] lg:h-[132px] flex items-center justify-between lg:grid lg:grid-cols-3">
          {/* Left: Promo Notice (desktop) / Home button (mobile) */}
          <div className="flex items-center">
            <Link
              href="/"
              aria-label="Home"
              className={`lg:hidden p-1.5 -ml-1.5 transition-colors ${
                isMobileTransparent
                  ? "text-white hover:text-[#e7c980] drop-shadow-[0_1px_2px_rgba(0,0,0,0.45)]"
                  : "text-[#1e1617] hover:text-[#c99738]"
              }`}
            >
              <Home className="w-[20px] h-[20px]" strokeWidth={1.6} />
            </Link>
            <div className="hidden lg:block leading-snug">
              <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#b86b77]">
                Free Shipping
              </p>
              <p className="text-[11px] text-[#766669] font-light mt-0.5 max-w-[240px]">
                On orders above ₹2,499 across India. Handcrafted in Lucknow.
              </p>
            </div>
          </div>

          {/* Center: Uploaded HUSNYA Logo (desktop only — logo is in bottom nav on mobile) */}
          <div className="hidden lg:flex justify-center">
            <Link href="/" aria-label="Husnya by Divya Jaiswal Home" className="block">
              <Image
                src="/images/husnya-logo.jpg"
                alt="Husnya by Divya Jaiswal"
                width={185}
                height={114}
                priority
                className="h-[88px] w-auto object-contain mix-blend-multiply brightness-[1.04] contrast-[1.08]"
              />
            </Link>
          </div>

          {/* Right: Search (mobile & desktop) + Cart (desktop only) */}
          <div className="flex items-center justify-end gap-4 lg:gap-6">
            <button
              type="button"
              onClick={openSearch}
              aria-label="Search products"
              className={`p-1 transition-colors cursor-pointer ${
                isMobileTransparent
                  ? "text-white hover:text-[#e7c980] drop-shadow-[0_1px_2px_rgba(0,0,0,0.45)] lg:text-[#111111] lg:hover:text-[#b8892a] lg:drop-shadow-none"
                  : "text-[#111111] hover:text-[#b8892a]"
              }`}
            >
              <Search className="w-[18px] h-[18px]" strokeWidth={1.6} />
            </button>

            <button
              type="button"
              onClick={openCart}
              aria-label={`Shopping bag (${cartCount})`}
              className="hidden lg:flex items-center gap-1.5 text-[#111111] hover:text-[#b8892a] transition-colors cursor-pointer"
            >
              <ShoppingBag className="w-[17px] h-[17px]" strokeWidth={1.6} />
              <span className="text-[11px] font-light tracking-[0.06em]">
                ( {cartCount} )
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* 3. Sticky Centered Navigation Bar with Product Mega Menus */}
      <header
        className="sticky top-0 z-50 w-full bg-[#ffffff]/95 backdrop-blur-sm border-t border-b border-[#efe3e3] hidden lg:block"
        onMouseLeave={handleScheduleClose}
      >
        <nav
          className="max-w-[1160px] mx-auto px-6 h-[56px] flex items-center justify-center gap-9"
          aria-label="Primary Navigation"
        >
          {NAV_LINKS.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname === item.href.split("?")[0] && !item.href.includes("?");
            const isMegaOpen = Boolean(item.megaKey && activeMega === item.megaKey);

            return (
              <div
                key={item.label}
                onMouseEnter={() => handleOpenMega(item.megaKey)}
                className="h-full flex items-center"
              >
                <Link
                  href={item.href}
                  onClick={() => setActiveMega(null)}
                  className={`relative inline-flex items-center gap-1 text-[12px] uppercase tracking-[0.15em] font-normal py-1 transition-colors group ${
                    isActive || isMegaOpen
                      ? "text-[#c99738] font-medium"
                      : "text-[#1e1617] hover:text-[#b86b77]"
                  }`}
                >
                  {item.label}
                  {item.megaKey && (
                    <ChevronDown
                      className={`w-3 h-3 transition-transform duration-300 ${
                        isMegaOpen ? "rotate-180 text-[#c99738]" : "text-[#9c888c]"
                      }`}
                      strokeWidth={1.8}
                    />
                  )}
                  <span
                    className={`absolute left-0 bottom-0 h-[1.5px] transition-all duration-300 ${
                      isActive || isMegaOpen
                        ? "w-full bg-[#c99738]"
                        : "w-0 bg-[#b86b77] group-hover:w-full"
                    }`}
                  />
                </Link>
              </div>
            );
          })}
        </nav>

        {/* Full-Width Product Showcase Mega Menu Dropdown */}
        {currentMega && (
          <div
            onMouseEnter={() => handleOpenMega(activeMega || undefined)}
            onMouseLeave={handleScheduleClose}
            className="absolute left-0 right-0 top-full z-50 bg-white border-b border-[#efdcdc] shadow-[0_20px_48px_rgba(36,23,26,0.10)]"
          >
            <div className="max-w-[1160px] mx-auto px-6 py-8 grid grid-cols-12 gap-8">
              {/* Left Category Quick Links */}
              <div className="col-span-3 border-r border-[#f2e4e6] pr-6 flex flex-col justify-between">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.24em] text-[#b86b77] font-medium mb-1.5">
                    Featured Edit
                  </p>
                  <h3 className="font-serif text-[23px] text-[#1e1617] mb-1.5">
                    {currentMega.title}
                  </h3>
                  <p className="text-[12px] font-light text-[#766669] leading-relaxed mb-5">
                    {currentMega.subtitle}
                  </p>
                  <ul className="space-y-2.5">
                    {currentMega.links.map((link) => (
                      <li key={link.label}>
                        <Link
                          href={link.href}
                          onClick={() => setActiveMega(null)}
                          className="text-[12px] text-[#4b3b3e] hover:text-[#c99738] hover:translate-x-1 transition-all inline-block"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={currentMega.viewAllHref}
                  onClick={() => setActiveMega(null)}
                  className="mt-6 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] font-medium text-[#c99738] hover:text-[#b86b77] transition-colors"
                >
                  {currentMega.viewAllLabel}
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              {/* Right: Our Products Showcase (4 Cards) */}
              <div className="col-span-9 grid grid-cols-4 gap-5">
                {currentMega.products.map((product) => (
                  <Link
                    key={product.id}
                    href={`/product/${product.slug}`}
                    onClick={() => setActiveMega(null)}
                    className="group block"
                  >
                    <div className="relative aspect-[3/4] bg-[#faf3f4] border border-[#f2e4e6] overflow-hidden mb-3">
                      <Image
                        src={product.images[0]}
                        alt={product.name}
                        fill
                        sizes="200px"
                        className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      />
                      {product.badge && (
                        <span
                          className={`absolute top-2 left-2 px-2 py-0.5 text-[9px] uppercase tracking-[0.14em] text-white ${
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
                    </div>
                    <h4 className="font-serif text-[15px] leading-snug text-[#1e1617] group-hover:text-[#c99738] transition-colors line-clamp-1">
                      {product.name}
                    </h4>
                    <div className="flex items-center gap-2 text-[12px] mt-0.5">
                      {product.originalPrice && product.originalPrice > product.price && (
                        <span className="text-[#9e8e91] line-through font-light">
                          {formatINR(product.originalPrice)}
                        </span>
                      )}
                      <span className="text-[#b86b77] font-medium">
                        {formatINR(product.price)}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Mobile Right-Side Sidebar Drawer with Expandable Sub-Menus */}
      {isMobileMenuOpen && (
        <div
          className="lg:hidden fixed inset-0 z-[80] flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation Sidebar"
        >
          {/* Backdrop */}
          <button
            type="button"
            aria-label="Close navigation menu"
            onClick={closeMobileMenu}
            className="absolute inset-0 bg-[#24171a]/45 backdrop-blur-[2px] cursor-pointer"
          />

          {/* Slide-In Right Panel */}
          <aside className="relative w-[84%] max-w-[340px] h-full bg-white shadow-[-16px_0_48px_rgba(36,23,26,0.18)] flex flex-col border-l border-[#efdcdc] animate-slide-in-right">
            {/* Sidebar Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-[#f0dfe2] bg-[#fffafa]">
              <Link href="/" onClick={closeMobileMenu} className="block">
                <Image
                  src="/images/husnya-logo-transparent.png"
                  alt="Husnya by Divya Jaiswal"
                  width={120}
                  height={76}
                  className="h-[46px] w-auto object-contain"
                />
              </Link>
              <button
                type="button"
                onClick={closeMobileMenu}
                aria-label="Close menu"
                className="w-9 h-9 border border-[#efdcdc] flex items-center justify-center text-[#24171a] hover:bg-[#fcf4f5] hover:border-[#c99738] transition-colors cursor-pointer"
              >
                <ChevronDown className="w-4 h-4 -rotate-90" strokeWidth={1.6} />
              </button>
            </div>

            {/* Accordion Menu List */}
            <nav className="flex-1 overflow-y-auto px-6 py-4 divide-y divide-[#f5e9eb]">
              {NAV_LINKS.map((item) => {
                const mega = item.megaKey ? getMegaConfig(item.megaKey) : null;
                const isExpanded = expandedMobileMenu === item.label;

                if (!mega) {
                  return (
                    <Link
                      key={item.label}
                      href={item.href}
                      onClick={closeMobileMenu}
                      className="flex items-center justify-between py-4 text-[12px] uppercase tracking-[0.18em] text-[#1e1617] hover:text-[#c99738] transition-colors font-medium"
                    >
                      {item.label}
                      <ArrowRight className="w-3.5 h-3.5 text-[#c99738]/70" strokeWidth={1.5} />
                    </Link>
                  );
                }

                return (
                  <div key={item.label} className="py-1">
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedMobileMenu((prev) =>
                          prev === item.label ? null : item.label
                        )
                      }
                      aria-expanded={isExpanded}
                      className={`w-full flex items-center justify-between py-3.5 text-[12px] uppercase tracking-[0.18em] font-medium transition-colors cursor-pointer ${
                        isExpanded ? "text-[#c99738]" : "text-[#1e1617] hover:text-[#b86b77]"
                      }`}
                    >
                      {item.label}
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-300 ${
                          isExpanded ? "rotate-180 text-[#c99738]" : "text-[#9c888c]"
                        }`}
                        strokeWidth={1.6}
                      />
                    </button>

                    {isExpanded && (
                      <div className="pl-3 pb-4 pt-1 space-y-2.5 border-l-2 border-[#c99738]/40 ml-1">
                        {mega.links.map((sub) => (
                          <Link
                            key={sub.label}
                            href={sub.href}
                            onClick={closeMobileMenu}
                            className="block text-[13px] font-light text-[#554448] hover:text-[#c99738] transition-colors py-0.5"
                          >
                            {sub.label}
                          </Link>
                        ))}
                        <Link
                          href={mega.viewAllHref}
                          onClick={closeMobileMenu}
                          className="inline-flex items-center gap-1.5 pt-1 text-[10px] uppercase tracking-[0.18em] text-[#b86b77] font-medium"
                        >
                          {mega.viewAllLabel}
                          <ArrowRight className="w-3 h-3" />
                        </Link>
                      </div>
                    )}
                  </div>
                );
              })}
            </nav>

            {/* Sidebar Footer Actions */}
            <div className="px-6 py-5 border-t border-[#f0dfe2] bg-[#fcf4f5] space-y-3">
              <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.16em]">
                <Link
                  href="/wishlist"
                  onClick={closeMobileMenu}
                  className="text-[#4b3b3e] hover:text-[#b86b77]"
                >
                  Wishlist ({wishlist.length})
                </Link>
                <Link
                  href="/admin"
                  onClick={closeMobileMenu}
                  className="text-[#b86b77] hover:text-[#c99738] font-medium"
                >
                  Admin
                </Link>
              </div>
              <a
                href={BRAND_INFO.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full py-2.5 border border-[#c99738]/50 bg-white text-[10px] uppercase tracking-[0.18em] text-[#24171a] hover:bg-[#c99738] hover:text-white transition-colors"
              >
                <Instagram className="w-3.5 h-3.5" strokeWidth={1.5} />
                {BRAND_INFO.instagramHandle}
              </a>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
