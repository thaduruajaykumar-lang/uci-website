import type { Metadata } from "next";
import SectionHeading from "@/components/SectionHeading";
import GalleryCard from "@/components/GalleryCard";
import CTASection from "@/components/CTASection";
import { galleryItems } from "@/lib/gallery";

const title = "Gallery";
const description =
  "Photos of cooling tower projects, manufacturing, installations and maintenance work by Universal Cooling Industries.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: "website" },
};

export default function GalleryPage() {
  return (
    <section className="bg-white px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Gallery"
          title="Our Work in Action"
          description="Explore some of our completed cooling tower projects, manufacturing facilities, installations and maintenance work carried out across various industries."
        />

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {galleryItems.map((item) => (
            <GalleryCard key={item.slug} item={item} />
          ))}
        </div>
      </div>

      <div className="mt-20">
        <CTASection
          title="Want to See More Projects?"
          description="Get in touch with Universal Cooling Industries to learn more about our work."
          primaryLabel="View All Projects"
          primaryHref="/projects"
        />
      </div>
    </section>
  );
}
