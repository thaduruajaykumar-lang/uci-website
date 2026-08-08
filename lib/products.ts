// Confirmed products only.
//
// NOTE: "poltudate cooling towers" is PENDING PRODUCT NAME CONFIRMATION
// from the company and is intentionally NOT included here. Do not add it
// until the correct spelling/name is verified.

export type Product = {
  slug: string;
  title: string;
  description: string;
  image: string;
};

export const products: Product[] = [
  {
    slug: "frp-cooling-towers",
    title: "FRP Cooling Towers",
    description:
      "Fibre-reinforced plastic cooling towers engineered for industrial cooling applications, built for corrosion resistance and durability.",
    image: "/images/products/frp/frp-tower-1.jpg",
  },
  {
    slug: "wooden-cooling-towers",
    title: "Wooden Cooling Towers",
    description:
      "Timber-constructed cooling towers manufactured to established industrial standards for dependable heat rejection.",
    image: "/images/products/wooden/wooden-tower-1.jpg",
  },
  {
    slug: "cooling-tower-spares",
    title: "Cooling Tower Spares",
    description:
      "A range of replacement parts and components for the upkeep and repair of industrial cooling towers.",
    image: "/images/products/spares/spares-1.jpg",
  },
  {
    slug: "cooling-tower-services",
    title: "Cooling Tower Services",
    description:
      "Installation, service, and maintenance support delivered by our team for industrial cooling tower systems.",
    image: "/images/gallery/service-1.jpg",
  },
];
