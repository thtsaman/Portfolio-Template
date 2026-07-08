"use client";
import { projects } from "@/lib/data";
import ProjectCard from "@/components/ProjectCard";
import SectionHeading from "@/components/SectionHeading";

export default function WorksPage() {
  return (
    <main className="min-h-screen pt-16 md:pt-24">
      <div className="max-w-5xl mx-auto px-6 py-12">
        <SectionHeading>All Projects</SectionHeading>
        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project, i) => (
            <ProjectCard key={project.title} {...project} index={i} />
          ))}
        </div>
      </div>
    </main>
  );
}
