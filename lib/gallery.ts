// Gallery items. Replace the `image` paths with actual company photographs
// once supplied — do not leave stock/placeholder images in production.

export type GalleryItem = {
  slug: string;
  title: string;
  image: string;
};

export const galleryItems: GalleryItem[] = [
  { slug: "wooden-tower", title: "Wooden Cooling Tower", image: "/images/gallery/wooden-tower.jpg" },
  { slug: "frp-tower", title: "FRP Cooling Tower", image: "/images/gallery/frp-tower.jpg" },
  { slug: "installation", title: "Cooling Tower Installation", image: "/images/gallery/installation.jpg" },
  { slug: "industrial-project", title: "Industrial Project", image: "/images/gallery/industrial-project.jpg" },
  { slug: "manufacturing-unit", title: "Manufacturing Unit", image: "/images/gallery/manufacturing-unit.jpg" },
  { slug: "maintenance", title: "Cooling Tower Maintenance", image: "/images/gallery/maintenance.jpg" },
];
