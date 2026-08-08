import Link from "next/link";
import WhatsAppButton from "./WhatsAppButton";

type CTASectionProps = {
  title: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
};

export default function CTASection({
  title,
  description,
  primaryLabel = "Contact Us",
  primaryHref = "/contact",
}: CTASectionProps) {
  return (
    <section className="bg-white px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl rounded-3xl bg-navy px-6 py-14 text-center shadow-card sm:px-12">
        <h2 className="text-2xl font-bold text-white sm:text-3xl">{title}</h2>
        {description && (
          <p className="mx-auto mt-4 max-w-2xl text-gray-300">{description}</p>
        )}
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href={primaryHref}
            className="w-full rounded-full bg-accent px-8 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-600 sm:w-auto"
          >
            {primaryLabel}
          </Link>
          <WhatsAppButton variant="outline" className="w-full sm:w-auto" />
        </div>
      </div>
    </section>
  );
}
