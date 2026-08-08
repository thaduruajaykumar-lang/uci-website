import Link from "next/link";
import { Factory, Wrench, LifeBuoy, ShieldCheck, ArrowRight } from "lucide-react";
import Hero from "@/components/Hero";
import SectionHeading from "@/components/SectionHeading";
import ServiceCard from "@/components/ServiceCard";
import ProductCard from "@/components/ProductCard";
import GalleryCard from "@/components/GalleryCard";
import CTASection from "@/components/CTASection";
import { services } from "@/lib/services";
import { products } from "@/lib/products";
import { galleryItems } from "@/lib/gallery";

const strengths = [
  {
    icon: Factory,
    title: "Manufacturing Focus",
    description:
      "Cooling towers designed and built for industrial cooling requirements.",
  },
  {
    icon: ShieldCheck,
    title: "FRP & Wooden Towers",
    description:
      "Experience across both FRP and wooden cooling tower construction.",
  },
  {
    icon: Wrench,
    title: "Spares & Support",
    description:
      "Replacement parts and components to keep systems running reliably.",
  },
  {
    icon: LifeBuoy,
    title: "Service & Maintenance",
    description:
      "On-site support for installation, service, and ongoing maintenance.",
  },
];

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* Company introduction */}
      <section className="bg-white px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="About Us"
          title="Industrial Cooling Tower Manufacturing & Service"
          description="Universal Cooling Industries works with industrial clients on cooling tower manufacturing, FRP and wooden cooling towers, spares, and service and maintenance support — helping keep industrial cooling systems running reliably."
        />
        <div className="mt-8 flex justify-center">
          <Link
            href="/about"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:text-accent-600"
          >
            Learn more about us
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* Services */}
      <section className="bg-navy-50 px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="What We Do"
            title="Our Services"
            description="Cooling tower manufacturing, spares, service and maintenance for industrial cooling applications."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => (
              <ServiceCard
                key={service.slug}
                icon={
                  service.slug === "manufacturing"
                    ? Factory
                    : service.slug === "spares"
                    ? Wrench
                    : service.slug === "service"
                    ? ShieldCheck
                    : LifeBuoy
                }
                title={service.title}
                description={service.description}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="bg-white px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Our Range"
            title="Products"
            description="FRP and wooden cooling towers, spares, and services built for industrial applications."
          />
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-navy px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Why Choose Us"
            title="Built on Engineering Capability"
            description="Our focus stays on manufacturing quality, spares availability, and dependable service support."
            light
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {strengths.map((item) => (
              <div
                key={item.title}
                className="rounded-3xl border border-white/10 bg-white/5 p-8"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/20">
                  <item.icon className="h-6 w-6 text-accent-300" aria-hidden="true" />
                </div>
                <h3 className="mt-5 text-lg font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-400">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery preview */}
      <section className="bg-white px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Gallery"
            title="Our Work in Action"
            description="Explore some of our completed cooling tower projects, manufacturing facilities, installations and maintenance work carried out across various industries."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {galleryItems.slice(0, 6).map((item) => (
              <GalleryCard key={item.slug} item={item} />
            ))}
          </div>
          <div className="mt-10 flex justify-center">
            <Link
              href="/gallery"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:text-accent-600"
            >
              View Full Gallery
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <CTASection
        title="Need a Reliable Cooling Tower Solution?"
        description="Talk to Universal Cooling Industries about manufacturing, spares, service, or maintenance for your cooling tower."
        primaryLabel="Get a Quote"
      />
    </>
  );
}
