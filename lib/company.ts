// Central source of truth for verified company information.
// Do not hard-code these values anywhere else — always import from here.

export const company = {
  name: "Universal Cooling Industries",
  phoneDisplay: "9030033887",
  whatsappDisplay: "9966599000",
  email: "unictowers@gmail.com",
  address: "2-20-45/13, Chilkanagar, Uppal, 500039",

  phoneLink: "tel:+919030033887",
  whatsappMessage:
    "Hello Universal Cooling Industries, I would like to enquire about your cooling tower products and services.",
  get whatsappLink() {
    return `https://wa.me/919966599000?text=${encodeURIComponent(
      this.whatsappMessage
    )}`;
  },
  emailLink: "mailto:unictowers@gmail.com",
};

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Products", href: "/products" },
  { label: "Projects", href: "/projects" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];
