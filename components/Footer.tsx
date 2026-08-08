import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, MapPin } from "lucide-react";
import { company, navLinks } from "@/lib/company";
import { products } from "@/lib/products";
import { services } from "@/lib/services";
import WhatsAppButton from "./WhatsAppButton";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy text-gray-300">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Company */}
          <div>
            <div className="mb-4 flex items-center gap-3">
              <Image
                src="/images/logo/logo.png"
                alt="Universal Cooling Industries logo"
                width={44}
                height={44}
                className="h-11 w-11 rounded-lg"
              />
              <p className="text-sm font-bold uppercase tracking-wide text-white">
                {company.name}
              </p>
            </div>
            <p className="text-sm leading-relaxed text-gray-400">
              Industrial cooling tower manufacturing, spares, service and
              maintenance.
            </p>
            <div className="mt-5">
              <WhatsAppButton variant="outline" />
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wide text-white">
              Quick Links
            </h3>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-400 hover:text-accent-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products / Services */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wide text-white">
              Products &amp; Services
            </h3>
            <ul className="space-y-2">
              {products.map((p) => (
                <li key={p.slug}>
                  <span className="text-sm text-gray-400">{p.title}</span>
                </li>
              ))}
              {services
                .filter((s) => s.slug === "maintenance")
                .map((s) => (
                  <li key={s.slug}>
                    <span className="text-sm text-gray-400">{s.title}</span>
                  </li>
                ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wide text-white">
              Contact
            </h3>
            <ul className="space-y-3 text-sm text-gray-400">
              <li className="flex items-start gap-2">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <a href={company.phoneLink} className="hover:text-accent-300">
                  {company.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <a href={company.emailLink} className="hover:text-accent-300">
                  {company.email}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <span>{company.address}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 text-center text-xs text-gray-500">
          © {year} {company.name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
