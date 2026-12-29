import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Sparkles, Truck, ShieldCheck, Gift } from "lucide-react";
import { HeroCarousel } from "@/components/HeroCarousel";
import { ProductCard } from "@/components/ProductCard";
import { OrnamentDivider } from "@/components/OrnamentDivider";
import { Reveal } from "@/components/Reveal";
import { PRODUCTS, CATEGORIES, TESTIMONIALS } from "@/data/catalog";

const MARQUEE_ITEMS = [
  "Authentic Lucknowi Chikankari",
  "Handcrafted by Master Karigars",
  "Pure Mulmul & Georgette",
  "Artisan Jewellery & Festive Sets",
  "Complimentary Express Shipping Above ₹2,499",
];

const PROMISES = [
  {
    icon: Sparkles,
    title: "Handcrafted in Lucknow",
    text: "Authentic single-needle Chikankari & heirloom handwork.",
  },
  {
    icon: Truck,
    title: "Express Shipping",
    text: "Complimentary pan-India delivery on orders above ₹2,499.",
  },
  {
    icon: ShieldCheck,
    title: "Pure Natural Fabrics",
    text: "Breathable mulmul cotton, handloom linen & fine georgette.",
  },
  {
    icon: Gift,
    title: "Signature Packaging",
    text: "Thoughtfully wrapped with care, ready for festive gifting.",
  },
];

export default function HomePage() {
  return (
    <div>
      {/* 1. Seamless Infinite Animated 3-Panel Hero Carousel */}
      <HeroCarousel />

      {/* 1b. Decorative Blush & Gold Marquee Ticker */}
      <div
        className="w-full bg-gradient-to-r from-[#fcf3f4] via-[#fff8f8] to-[#fcf3f4] border-b border-[#efdcdc] py-3.5 overflow-hidden"
        aria-label="Brand Highlights"
      >
        <div className="animate-marquee">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
            <span
              key={`${item}-${i}`}
              className="inline-flex items-center gap-6 px-6 text-[11px] uppercase tracking-[0.22em] text-[#6b4d52] whitespace-nowrap"
            >
              <span>{item}</span>
              <span className="text-[#c99738] text-[10px]" aria-hidden="true">
                ✦
              </span>
            </span>
          ))}
        </div>
      </div>

      {/* 2. Section Intro Header + 4x2 Product Grid */}
      <section className="max-w-[1160px] mx-auto px-6 pt-20 pb-20">
        <Reveal>
          <div className="text-center max-w-[620px] mx-auto mb-14">
            <p className="text-[11px] uppercase tracking-[0.28em] text-[#b86b77] font-medium mb-2">
              Signature Edit
            </p>
            <h2 className="font-serif text-[38px] md:text-[46px] font-normal text-[#1e1617] tracking-[0.01em]">
              Timeless Handwork
            </h2>
            <OrnamentDivider />
            <p className="text-[14px] font-light text-[#766669] leading-[1.8]">
              Discover authentic Lucknowi Chikankari kurtis, heirloom hand-embroidered ensembles, and artisan jewellery curated for graceful everyday & festive wear.
            </p>
          </div>
        </Reveal>

        {/* 4 Columns × 2 Rows = 8 Curated Pieces */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-5 md:gap-x-[30px] gap-y-12">
          {PRODUCTS.slice(0, 8).map((product, i) => (
            <Reveal key={product.id} delayMs={(i % 4) * 70}>
              <ProductCard product={product} />
            </Reveal>
          ))}
        </div>

        <Reveal delayMs={120}>
          <div className="text-center mt-14">
            <Link
              href="/shop"
              className="btn-gold-shimmer inline-block border border-[#c99738] text-[#1e1617] hover:bg-[#c99738] hover:text-white text-[11px] uppercase tracking-[0.22em] font-medium px-11 py-4 transition-colors"
            >
              View Full Collection
            </Link>
          </div>
        </Reveal>
      </section>

      {/* 3. Full-Width Parallax Editorial Banner with Royal Double Gold Frame */}
      <section className="relative w-full h-[540px] md:h-[600px] flex items-center justify-center overflow-hidden bg-[#24171a] px-5">
        <Image
          src="/images/husnya/hero-1.webp"
          alt="The Husnya Festive Edit"
          fill
          sizes="100vw"
          className="object-cover object-[center_22%] opacity-60 animate-ken-burns"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#24171a]/80 via-[#3b2028]/45 to-[#24171a]/55" />

        {/* Ornamental Double Border Frame */}
        <div className="relative z-10 w-full max-w-[860px] border border-[#e7c980]/55 p-2.5 md:p-3">
          <div className="border border-[#f4d2d7]/40 bg-[#24171a]/30 backdrop-blur-[2px] px-6 py-12 md:py-16 text-center text-white">
            <p className="font-serif text-[19px] md:text-[22px] font-normal tracking-[0.04em] text-[#f4d2d7] mb-2">
              The Lucknowi Edit
            </p>
            <h2 className="font-serif text-[38px] md:text-[54px] font-normal leading-[1.12] tracking-[0.01em]">
              Crafted by Hand, Worn with Grace
            </h2>
            <OrnamentDivider light />
            <p className="text-[13px] md:text-[14px] font-light text-[#f4e4e6] max-w-[520px] mx-auto mb-8 leading-relaxed">
              Fluid georgette Anarkalis, airy mulmul kurtis, and heirloom mirror jhumkas brought straight from Lucknow&apos;s finest artisans.
            </p>
            <Link
              href="/shop"
              className="btn-gold-shimmer inline-block bg-[#c99738] hover:bg-[#b86b77] text-white text-[11px] uppercase tracking-[0.22em] font-medium px-11 py-[18px] transition-colors shadow-md"
            >
              Explore Collection
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Curated Categories Strip */}
      <section className="max-w-[1160px] mx-auto px-6 py-20">
        <Reveal>
          <div className="text-center max-w-[540px] mx-auto mb-12">
            <p className="text-[11px] uppercase tracking-[0.28em] text-[#b86b77] font-medium mb-2">
              Explore By Style
            </p>
            <h2 className="font-serif text-[34px] md:text-[42px] font-normal text-[#1e1617]">
              Shop by Category
            </h2>
            <OrnamentDivider />
            <p className="text-[14px] font-light text-[#766669]">
              From whisper-light mulmul kurtis to statement jhumkas.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 md:gap-[30px]">
          {CATEGORIES.map((cat, i) => (
            <Reveal key={cat.slug} delayMs={i * 80}>
              <Link
                href={`/shop?category=${cat.slug}`}
                className="group block text-center"
              >
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#faf3f4] border border-[#f2e2e4] mb-4 p-1.5">
                  <div className="relative w-full h-full overflow-hidden">
                    <Image
                      src={cat.image}
                      alt={cat.name}
                      fill
                      sizes="(max-width: 768px) 50vw, 25vw"
                      className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-[#24171a]/0 group-hover:bg-[#b86b77]/15 transition-colors" />
                  </div>
                  <div className="absolute inset-2.5 border border-[#e7c980]/0 group-hover:border-[#e7c980]/70 transition-colors duration-500 pointer-events-none" />
                </div>
                <h3 className="font-serif text-[19px] text-[#1e1617] group-hover:text-[#c99738] transition-colors">
                  {cat.name}
                </h3>
                <p className="text-[12px] font-light text-[#766669] mt-1">
                  {cat.tagline}
                </p>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 4b. Boutique Service Promise Strip with Jaal Texture */}
      <section className="w-full bg-[#fffafa] bg-jaal-pattern border-t border-b border-[#f0dfe2] py-16">
        <div className="max-w-[1160px] mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {PROMISES.map((p, i) => {
            const Icon = p.icon;
            return (
              <Reveal key={p.title} delayMs={i * 70}>
                <div className="text-center px-4">
                  <div className="w-12 h-12 mx-auto mb-4 border border-[#c99738]/55 bg-white flex items-center justify-center rotate-45">
                    <Icon
                      className="w-5 h-5 text-[#b86b77] -rotate-45"
                      strokeWidth={1.4}
                    />
                  </div>
                  <h3 className="font-serif text-[19px] text-[#1e1617] mb-1.5">
                    {p.title}
                  </h3>
                  <p className="text-[12px] font-light text-[#766669] leading-relaxed">
                    {p.text}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* 5. Patron Notes / Testimonials (Blush Pink + Delicate Gold Corners) */}
      <section className="w-full bg-[#fcf4f5] py-20">
        <div className="max-w-[1160px] mx-auto px-6">
          <Reveal>
            <div className="text-center mb-12">
              <p className="text-[11px] uppercase tracking-[0.28em] text-[#b86b77] font-medium mb-2">
                Love Notes
              </p>
              <h2 className="font-serif text-[32px] md:text-[38px] font-normal text-[#1e1617]">
                Words from Our Patrons
              </h2>
              <OrnamentDivider />
            </div>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-9">
            {TESTIMONIALS.map((t, i) => (
              <Reveal key={t.id} delayMs={i * 90}>
                <blockquote className="relative bg-white p-9 border border-[#efdcdc] shadow-[0_8px_28px_rgba(184,107,119,0.08)] flex flex-col justify-between h-full">
                  {/* Delicate gold corner flourishes */}
                  <span className="absolute top-2 left-2 w-3.5 h-3.5 border-t border-l border-[#c99738]" aria-hidden="true" />
                  <span className="absolute top-2 right-2 w-3.5 h-3.5 border-t border-r border-[#c99738]" aria-hidden="true" />
                  <span className="absolute bottom-2 left-2 w-3.5 h-3.5 border-b border-l border-[#c99738]" aria-hidden="true" />
                  <span className="absolute bottom-2 right-2 w-3.5 h-3.5 border-b border-r border-[#c99738]" aria-hidden="true" />

                  <p className="font-serif text-[18px] italic text-[#3a2a2e] leading-relaxed mb-6">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <div className="text-[11px] uppercase tracking-[0.16em] text-[#8a7579]">
                    <span className="text-[#b86b77] font-medium">{t.author}</span> — {t.city}
                  </div>
                </blockquote>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
