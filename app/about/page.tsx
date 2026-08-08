import type { Metadata } from "next";
import { Factory, ShieldCheck, Wrench, LifeBuoy, Users } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import CTASection from "@/components/CTASection";

const title = "About Us";
const description =
  "Universal Cooling Industries focuses on cooling tower manufacturing, FRP and wooden cooling towers, spares, service and maintenance for industrial applications.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: "website" },
};

const focusAreas = [
  {
    icon: Factory,
    title: "Manufacturing",
    description:
      "Design and manufacturing of industrial cooling towers.",
  },
  {
    icon: ShieldCheck,
    title: "FRP & Wooden Cooling Towers",
    description:
      "Work across both fibre-reinforced plastic and timber cooling tower construction.",
  },
  {
    icon: Wrench,
    title: "Spares",
    description:
      "Replacement parts and components to support cooling tower upkeep.",
  },
  {
    icon: LifeBuoy,
    title: "Service & Maintenance",
    description:
      "On-site service and maintenance support for industrial cooling systems.",
  },
  {
    icon: Users,
    title: "Customer Support",
    description:
      "Direct communication with the team by phone, WhatsApp, or email for enquiries and support.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="bg-navy px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-sm font-bold uppercase tracking-widest text-accent-300">
            About Us
          </p>
          <h1 className="mt-4 text-4xl font-bold text-white sm:text-5xl">
            Universal Cooling Industries
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-gray-300">
            We work with industrial clients on cooling tower manufacturing,
            FRP and wooden cooling towers, spares, and service and
            maintenance support — helping keep industrial cooling systems
            running reliably.
          </p>
        </div>
      </section>

      <section className="bg-white px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Our Focus"
            title="What We Do"
            description="Our work spans the full lifecycle of an industrial cooling tower — from manufacturing through to ongoing service and support."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {focusAreas.map((item) => (
              <div
                key={item.title}
                className="rounded-3xl border border-navy-100 bg-white p-8 shadow-card"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-50">
                  <item.icon className="h-6 w-6 text-accent" aria-hidden="true" />
                </div>
                <h3 className="mt-5 text-lg font-bold text-navy">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Have a Question About Our Capabilities?"
        description="Get in touch with Universal Cooling Industries to discuss your cooling tower requirements."
        primaryLabel="Contact Us"
      />
    </>
  );
}
