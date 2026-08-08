"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, Phone } from "lucide-react";
import { company, navLinks } from "@/lib/company";
import WhatsAppButton from "./WhatsAppButton";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 w-full border-b border-navy-700/10 bg-navy shadow-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <Image
            src="/images/logo/logo.png"
            alt="Universal Cooling Industries logo"
            width={44}
            height={44}
            className="h-11 w-11 rounded-lg"
          />
          <div className="leading-tight">
            <p className="text-sm font-bold uppercase tracking-wide text-white sm:text-base">
              Universal Cooling
            </p>
            <p className="text-xs font-medium uppercase tracking-widest text-accent-300">
              Industries
            </p>
          </div>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors ${
                  isActive
                    ? "text-accent"
                    : "text-gray-200 hover:text-accent-300"
                }`}
                aria-current={isActive ? "page" : undefined}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTAs */}
        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={company.phoneLink}
            className="hidden items-center gap-2 text-sm font-medium text-gray-200 hover:text-accent-300 xl:flex"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            {company.phoneDisplay}
          </a>
          <Link
            href="/contact"
            className="rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-white shadow-card transition-colors hover:bg-accent-600"
          >
            Get a Quote
          </Link>
          <WhatsAppButton variant="icon" />
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-md text-white lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="border-t border-white/10 bg-navy-800 lg:hidden">
          <nav className="flex flex-col gap-1 px-4 py-4" aria-label="Mobile Primary">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={`rounded-md px-3 py-3 text-sm font-medium ${
                  pathname === link.href
                    ? "bg-white/5 text-accent"
                    : "text-gray-200 hover:bg-white/5 hover:text-accent-300"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-3 flex flex-col gap-3 px-3">
              <a
                href={company.phoneLink}
                className="flex items-center gap-2 text-sm font-medium text-gray-200"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call {company.phoneDisplay}
              </a>
              <Link
                href="/contact"
                onClick={() => setOpen(false)}
                className="rounded-full bg-accent px-5 py-3 text-center text-sm font-semibold text-white"
              >
                Get a Quote
              </Link>
              <WhatsAppButton variant="solid" className="w-full" />
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
