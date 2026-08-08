import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import WhatsAppButton from "./WhatsAppButton";

export default function Hero() {
  return (
    <section className="relative flex min-h-[600px] items-center overflow-hidden bg-navy-900 sm:min-h-[680px]">
      <div className="absolute inset-0">
        <Image
          src="/images/hero/hero-cooling-tower.jpg"
          alt="Industrial cooling tower installation"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-900/95 via-navy-900/85 to-navy-900/60" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-widest text-accent-300">
            Industrial Cooling Solutions
          </p>
          <h1 className="mt-4 text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
            Reliable Cooling Tower Solutions for Industrial Applications
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-gray-300">
            Universal Cooling Industries delivers cooling tower
            manufacturing, FRP and wooden cooling towers, genuine spares, and
            dependable service and maintenance support.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-8 py-3.5 text-sm font-semibold text-white shadow-card transition-colors hover:bg-accent-600"
            >
              Get a Quote
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/products"
              className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-white/30 px-8 py-3.5 text-sm font-semibold text-white transition-colors hover:border-white hover:bg-white/10"
            >
              Explore Products
            </Link>
            <WhatsAppButton />
          </div>
        </div>
      </div>
    </section>
  );
}
