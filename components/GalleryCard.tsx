import Image from "next/image";
import { Camera, ArrowRight } from "lucide-react";
import type { GalleryItem } from "@/lib/gallery";

export default function GalleryCard({ item }: { item: GalleryItem }) {
  return (
    <div className="group relative h-72 overflow-hidden rounded-3xl bg-navy-100 shadow-xl">
      <Image
        src={item.image}
        alt={item.title}
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        className="object-cover transition-transform duration-500 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-navy-900/90 via-navy-900/20 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-95" />
      <div className="absolute inset-x-0 bottom-0 p-6">
        <Camera className="h-6 w-6 text-accent" aria-hidden="true" />
        <h3 className="mt-2 text-lg font-bold text-white">{item.title}</h3>
        <span className="mt-1 inline-flex items-center gap-1.5 text-sm font-medium text-accent-300">
          View Gallery
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </span>
      </div>
    </div>
  );
}
