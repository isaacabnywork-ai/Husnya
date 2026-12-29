import React from "react";
import { notFound } from "next/navigation";
import { PRODUCTS } from "@/data/catalog";
import { ProductDetailClient } from "@/components/ProductDetailClient";
import { ProductCard } from "@/components/ProductCard";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = PRODUCTS.find((p) => p.slug === slug);
  if (!product) notFound();

  const related = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 4);

  return (
    <div className="max-w-[1160px] mx-auto px-6 py-12 md:py-16">
      <ProductDetailClient product={product} />

      <section className="mt-24 pt-16 border-t border-[#eaeaea]">
        <div className="text-center mb-12">
          <h2 className="font-serif text-[32px] font-normal text-[#111111]">
            You May Also Like
          </h2>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-5 md:gap-x-[30px] gap-y-12">
          {related.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </section>
    </div>
  );
}
