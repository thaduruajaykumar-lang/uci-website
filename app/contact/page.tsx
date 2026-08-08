import type { Metadata } from "next";
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import { company } from "@/lib/company";
import ContactForm from "@/components/ContactForm";
import WhatsAppButton from "@/components/WhatsAppButton";

const title = "Contact";
const description =
  "Contact Universal Cooling Industries by phone, WhatsApp, email, or by sending an enquiry.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: "website" },
};

const infoCards = [
  {
    icon: Phone,
    label: "Phone",
    value: company.phoneDisplay,
    href: company.phoneLink,
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: company.whatsappDisplay,
    href: company.whatsappLink,
  },
  {
    icon: Mail,
    label: "Email",
    value: company.email,
    href: company.emailLink,
  },
  {
    icon: MapPin,
    label: "Address",
    value: company.address,
    href: undefined,
  },
];

export default function ContactPage() {
  return (
    <>
      <section className="bg-navy px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-sm font-bold uppercase tracking-widest text-accent-300">
            Get in Touch
          </p>
          <h1 className="mt-4 text-4xl font-bold text-white sm:text-5xl">
            Contact Us
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-gray-300">
            Reach Universal Cooling Industries by phone, WhatsApp, email, or
            by sending an enquiry below.
          </p>
        </div>
      </section>

      <section className="bg-white px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-5">
          {/* Left: contact info */}
          <div className="lg:col-span-2">
            <h2 className="text-xl font-bold text-navy">Contact Information</h2>
            <div className="mt-6 space-y-4">
              {infoCards.map((card) => {
                const content = (
                  <div className="flex items-start gap-4 rounded-2xl border border-navy-100 bg-white p-5 shadow-card">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent-50">
                      <card.icon className="h-5 w-5 text-accent" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                        {card.label}
                      </p>
                      <p className="mt-1 break-words text-sm font-medium text-navy">
                        {card.value}
                      </p>
                    </div>
                  </div>
                );
                return card.href ? (
                  <a
                    key={card.label}
                    href={card.href}
                    target={card.label === "WhatsApp" ? "_blank" : undefined}
                    rel={card.label === "WhatsApp" ? "noopener noreferrer" : undefined}
                    className="block transition-transform hover:-translate-y-0.5"
                  >
                    {content}
                  </a>
                ) : (
                  <div key={card.label}>{content}</div>
                );
              })}
            </div>

            <div className="mt-6">
              <WhatsAppButton variant="solid" className="w-full" />
            </div>
          </div>

          {/* Right: enquiry form */}
          <div className="lg:col-span-3">
            <div className="rounded-3xl border border-navy-100 bg-white p-8 shadow-card">
              <h2 className="text-xl font-bold text-navy">Send an Enquiry</h2>
              <p className="mt-2 text-sm text-gray-600">
                Fill in the form below and our team will get back to you.
              </p>
              <div className="mt-6">
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
