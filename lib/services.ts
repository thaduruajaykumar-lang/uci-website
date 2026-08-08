// Only confirmed services. Do not add unverified capabilities.

export type Service = {
  slug: string;
  title: string;
  description: string;
  image: string;
};

export const services: Service[] = [
  {
    slug: "manufacturing",
    title: "Cooling Tower Manufacturing",
    description:
      "Design and manufacturing of industrial cooling towers built for reliable, continuous operation.",
    image: "/images/products/frp/frp-tower-1.jpg",
  },
  {
    slug: "spares",
    title: "Cooling Tower Spares",
    description:
      "Genuine replacement parts and components to keep your cooling tower running at full efficiency.",
    image: "/images/products/spares/spares-1.jpg",
  },
  {
    slug: "service",
    title: "Cooling Tower Service",
    description:
      "On-site service support for installation, inspection, and repair of industrial cooling towers.",
    image: "/images/gallery/service-1.jpg",
  },
  {
    slug: "maintenance",
    title: "Cooling Tower Maintenance",
    description:
      "Scheduled maintenance support to help extend the working life of your cooling tower systems.",
    image: "/images/gallery/maintenance-1.jpg",
  },
];
