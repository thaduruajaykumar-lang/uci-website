import type { Metadata } from "next";
import SectionHeading from "@/components/SectionHeading";
import ProjectCard from "@/components/ProjectCard";
import CTASection from "@/components/CTASection";
import { projects } from "@/lib/projects";

const title = "Projects";
const description =
  "Industrial cooling tower projects completed by Universal Cooling Industries.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: "website" },
};

export default function ProjectsPage() {
  return (
    <>
      <section className="bg-navy px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-sm font-bold uppercase tracking-widest text-accent-300">
            Our Work
          </p>
          <h1 className="mt-4 text-4xl font-bold text-white sm:text-5xl">
            Projects
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-gray-300">
            A look at cooling tower projects carried out by Universal
            Cooling Industries.
          </p>
        </div>
      </section>

      <section className="bg-white px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="Projects" title="Recent Work" align="left" />

          {projects.length > 0 ? (
            <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {projects.map((project) => (
                <ProjectCard key={project.slug} project={project} />
              ))}
            </div>
          ) : (
            <div className="mt-12 rounded-3xl border border-dashed border-navy-200 bg-navy-50 p-12 text-center">
              <p className="text-base text-gray-600">
                Project details are being added. Contact us directly to
                discuss examples of our work.
              </p>
            </div>
          )}
        </div>
      </section>

      <CTASection
        title="Have a Cooling Tower Project in Mind?"
        description="Get in touch to discuss your requirements with Universal Cooling Industries."
        primaryLabel="Contact Us"
      />
    </>
  );
}
