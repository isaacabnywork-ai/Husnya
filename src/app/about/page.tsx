import React from "react";
import Link from "next/link";
import Image from "next/image";
import { BRAND_INFO } from "@/data/catalog";

export default function AboutPage() {
  return (
    <div>
      {/* Editorial Hero */}
      <section className="max-w-[1160px] mx-auto px-6 py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="relative aspect-[3/4] bg-[#efefef] overflow-hidden">
            <Image
              src="/images/husnya/hero-3.jpg"
              alt="Husnya Lucknowi Chikankari craftsmanship"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-top"
            />
          </div>

          <div className="space-y-6">
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#b8892a]">
              Our Story
            </p>
            <h1 className="font-serif text-[38px] md:text-[48px] font-normal leading-[1.15] text-[#111111]">
              Heirloom Chikankari, Reimagined for Today
            </h1>
            <p className="text-[14px] font-light text-[#555555] leading-[1.9]">
              Founded by Divya Jaiswal in the heart of Lucknow, <strong>Husnya</strong> celebrates the quiet poetry of hand-embroidered Indian fashion. We collaborate directly with generations of master karigars to preserve authentic stitches — from delicate bakhiya shadow work to intricate phanda and keel kangan motifs.
            </p>
            <p className="text-[14px] font-light text-[#555555] leading-[1.9]">
              Every kurti, festive Anarkali set, and artisan jewellery piece is thoughtfully selected for breathability, lasting elegance, and effortless modern styling.
            </p>
            <div className="pt-4">
              <Link
                href="/shop"
                className="inline-block bg-[#111111] hover:bg-[#b8892a] text-white text-[11px] uppercase tracking-[0.2em] px-10 py-4 transition-colors"
              >
                Explore the Atelier
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Craft Values */}
      <section className="w-full bg-[#fcf4f5] border-t border-b border-[#f0dfe2] py-20">
        <div className="max-w-[1160px] mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-10 text-center">
          <div>
            <h2 className="font-serif text-[24px] mb-3">Direct from Artisans</h2>
            <p className="text-[13px] font-light text-[#666666] leading-relaxed">
              Partnering directly with skilled Lucknowi karigars ensures fair wages and preserves centuries-old needlecraft.
            </p>
          </div>
          <div>
            <h2 className="font-serif text-[24px] mb-3">Natural Fabrics</h2>
            <p className="text-[13px] font-light text-[#666666] leading-relaxed">
              Breathable pure mulmul cotton, handloom linen, and fluid georgette chosen for comfort across every climate.
            </p>
          </div>
          <div>
            <h2 className="font-serif text-[24px] mb-3">Thoughtful Finishing</h2>
            <p className="text-[13px] font-light text-[#666666] leading-relaxed">
              From hand-edged gota dupattas to curated oxidized jhumkas, every detail is inspected before reaching your doorstep.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Note */}
      <section className="max-w-[700px] mx-auto px-6 py-20 text-center">
        <h2 className="font-serif text-[32px] mb-3">Connect with Husnya</h2>
        <p className="text-[14px] font-light text-[#666666] leading-relaxed mb-6">
          For styling guidance, bulk festive orders, or bespoke sizing requests, reach us at{" "}
          <span className="text-[#111111] font-normal">{BRAND_INFO.email}</span> or message us on Instagram.
        </p>
        <a
          href={BRAND_INFO.instagram}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block border border-[#111111] hover:bg-[#111111] hover:text-white text-[#111111] text-[11px] uppercase tracking-[0.2em] px-9 py-3.5 transition-colors"
        >
          Follow {BRAND_INFO.instagramHandle}
        </a>
      </section>
    </div>
  );
}
