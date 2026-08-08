import { MessageCircle } from "lucide-react";
import { company } from "@/lib/company";

type WhatsAppButtonProps = {
  variant?: "solid" | "outline" | "floating" | "icon";
  label?: string;
  className?: string;
};

export default function WhatsAppButton({
  variant = "solid",
  label = "WhatsApp Us",
  className = "",
}: WhatsAppButtonProps) {
  const baseClasses =
    "inline-flex items-center justify-center gap-2 font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-green-600";

  if (variant === "floating") {
    return (
      <a
        href={company.whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contact Universal Cooling Industries on WhatsApp"
        className={`fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg hover:bg-[#1DA851] focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-green-600 ${className}`}
      >
        <MessageCircle className="h-7 w-7" aria-hidden="true" />
      </a>
    );
  }

  if (variant === "icon") {
    return (
      <a
        href={company.whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contact Universal Cooling Industries on WhatsApp"
        className={`flex h-10 w-10 items-center justify-center rounded-full bg-[#25D366] text-white hover:bg-[#1DA851] ${baseClasses} ${className}`}
      >
        <MessageCircle className="h-5 w-5" aria-hidden="true" />
      </a>
    );
  }

  const styleClasses =
    variant === "outline"
      ? "border-2 border-[#25D366] text-[#25D366] hover:bg-[#25D366] hover:text-white rounded-full px-6 py-3"
      : "bg-[#25D366] text-white hover:bg-[#1DA851] rounded-full px-6 py-3";

  return (
    <a
      href={company.whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contact Universal Cooling Industries on WhatsApp"
      className={`${baseClasses} ${styleClasses} ${className}`}
    >
      <MessageCircle className="h-5 w-5" aria-hidden="true" />
      {label}
    </a>
  );
}
