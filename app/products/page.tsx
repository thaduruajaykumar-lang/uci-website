import type { Metadata } from "next";
import SectionHeading from "@/components/SectionHeading";
import ProductCard from "@/components/ProductCard";
import CTASection from "@/components/CTASection";
import { products } from "@/lib/products";

const title = "Products";
const description =
  "FRP cooling towers, wooden cooling towers, cooling tower spares, and cooling tower services from Universal Cooling Industries.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: "website" },
};

export default function ProductsPage() {
  return (
    <>
      <section className="bg-navy px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-sm font-bold uppercase tracking-widest text-accent-300">
            Our Range
          </p>
          <h1 className="mt-4 text-4xl font-bold text-white sm:text-5xl">
            Products
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-gray-300">
            FRP and wooden cooling towers, spares, and services built for
            industrial cooling applications.
          </p>
        </div>
      </section>

      <section className="bg-white px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Products & Services"
            title="What We Offer"
            align="left"
          />
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Looking for a Specific Cooling Tower Product?"
        description="Reach out with your requirements and the team at Universal Cooling Industries will get back to you."
        primaryLabel="Get a Quote"
      />
    </>
  );
}
