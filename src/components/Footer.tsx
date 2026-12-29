"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Instagram, ChevronUp } from "lucide-react";
import { BRAND_INFO } from "@/data/catalog";

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer id="newsletter" className="relative w-full bg-gradient-to-b from-[#2a1a1f] to-[#211418] text-white border-t border-[#c99738]/40">
      {/* Main 4-Column Footer (Warm Rose-Plum & Antique Gold) */}
      <div className="max-w-[1160px] mx-auto px-6 py-16 md:py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Col 1 */}
          <div>
            <h5 className="font-serif text-[19px] font-normal text-[#f4dce0] mb-5">Customer Services</h5>
            <ul className="space-y-2.5 text-[13px] font-light text-[#d5c3c6]">
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/shop" className="hover:text-white transition-colors">
                  Shipping Information
                </Link>
              </li>
              <li>
                <Link href="/wishlist" className="hover:text-white transition-colors">
                  Saved Wishlist
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  Returns & Exchanges
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  FAQ&apos;s
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 2 */}
          <div>
            <h5 className="font-serif text-[19px] font-normal text-[#f4dce0] mb-5">Collections</h5>
            <ul className="space-y-2.5 text-[13px] font-light text-[#d5c3c6]">
              <li>
                <Link href="/shop?category=chikankari-kurtis" className="hover:text-white transition-colors">
                  Chikankari Kurtis
                </Link>
              </li>
              <li>
                <Link href="/shop?category=kurta-sets" className="hover:text-white transition-colors">
                  Kurta & Anarkali Sets
                </Link>
              </li>
              <li>
                <Link href="/shop?category=short-kurtas" className="hover:text-white transition-colors">
                  Short Kurtis
                </Link>
              </li>
              <li>
                <Link href="/shop?category=sleeveless-kurtis" className="hover:text-white transition-colors">
                  Sleeveless Kurtis
                </Link>
              </li>
              <li>
                <Link href="/shop?category=jewellery-accessories" className="hover:text-white transition-colors">
                  Jewellery & Accessories
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3 */}
          <div>
            <h5 className="font-serif text-[19px] font-normal text-[#f4dce0] mb-5">Follow Husnya</h5>
            <ul className="space-y-2.5 text-[13px] font-light text-[#d5c3c6]">
              <li>
                <a
                  href={BRAND_INFO.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-white transition-colors"
                >
                  <Instagram className="w-3.5 h-3.5" strokeWidth={1.5} />
                  Instagram ({BRAND_INFO.instagramHandle})
                </a>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  Our Lucknow Atelier
                </Link>
              </li>
              <li>
                <Link href="/shop" className="hover:text-white transition-colors">
                  Shop All Pieces
                </Link>
              </li>
              <li className="text-[#888888] pt-1">{BRAND_INFO.email}</li>
            </ul>
          </div>

          {/* Col 4: Join The Club */}
          <div>
            <h5 className="font-serif text-[19px] font-normal text-[#f4dce0] mb-5">Join The Circle</h5>
            {subscribed ? (
              <p className="text-[13px] text-[#e7c980] py-2">
                Thank you for joining the Husnya Circle.
              </p>
            ) : (
              <form onSubmit={handleSubmit} className="flex w-full">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email Address*"
                  aria-label="Email address for newsletter"
                  className="flex-1 min-w-0 h-[40px] px-3 bg-[#fff8f8] text-[#1e1617] text-[12px] outline-none placeholder:text-[#8f7d80]"
                />
                <button
                  type="submit"
                  className="h-[40px] px-5 bg-[#c99738] hover:bg-[#b86b77] text-white text-[11px] uppercase tracking-[0.16em] font-medium transition-colors cursor-pointer shrink-0"
                >
                  Join
                </button>
              </form>
            )}
            <p className="text-[12px] font-light text-[#cbb5b9] leading-relaxed mt-3.5">
              Sign up for exclusive Lucknowi handwork launches, festive edits, and early access.
            </p>
            <div className="flex flex-wrap gap-1.5 mt-5">
              {["UPI", "VISA", "MASTERCARD", "COD"].map((badge) => (
                <span
                  key={badge}
                  className="px-2 py-1 text-[9px] tracking-[0.1em] border border-[#e7c980]/35 text-[#f4dce0]/85"
                >
                  {badge}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Strip */}
      <div className="w-full bg-[#1a1013] py-5 px-6 text-center border-t border-[#c99738]/20">
        <p className="text-[12px] font-light text-[#b59fa3]">
          © {new Date().getFullYear()} Husnya by Divya Jaiswal, All Rights Reserved. Handcrafted in Lucknow, India.
        </p>
      </div>

      {/* Floating Gold Back-to-Top Square */}
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Back to top"
        className="fixed bottom-6 right-6 z-40 w-[40px] h-[40px] bg-[#c99738] hover:bg-[#b86b77] text-white flex items-center justify-center shadow-md transition-colors cursor-pointer"
      >
        <ChevronUp className="w-4 h-4" strokeWidth={2} />
      </button>
    </footer>
  );
}
