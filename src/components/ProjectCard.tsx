"use client";
import Image from "next/image";
import { Github,ExternalLink } from "lucide-react";

interface ProjectCardProps {
  title: string;
  subtitle: string;
  tag?: string;
  tagColor?: string;
  image?: string;
  description: string;
  features: string[];
  tech: string[];
  badge?: string | null;
  github?: string;
  live?: string;
  index: number;
}

export default function ProjectCard({
  title, subtitle, tag, tagColor, image, description, features, tech, badge, github,live,
}: ProjectCardProps) {
  return (
    <div className="relative bg-gradient-to-b from-[#f8efe3] to-[#f2e6d5] border border-[#d9c4a6] rounded-2xl overflow-hidden group">
      {/* Badge — absolute top-right corner */}
      {badge && (
        <span className="absolute top-3 right-3 z-10 px-3 py-1 text-[11px] font-semibold bg-[#edd7b5] text-[#82552b] border border-[#d0ad84] rounded-full">
          🏆 {badge}
        </span>
      )}

      {/* Screenshot */}
      {image && (
       <div className="relative h-44 sm:h-56 w-full overflow-hidden border-b-2 border-[#d8c3a6]">
  <Image
    src={image}
    alt={title}
    fill
    className="object-cover object-center"
  />
</div>
      )}

      <div className="p-5 sm:p-8">
        {/* Tag */}
        {tag && (
          <span className={`inline-block px-3 py-1 text-[11px] font-medium uppercase tracking-wider border rounded-full mb-4 ${tagColor || "text-stone-700 bg-[#eadcc7] border-[#d5bea0]"}`}>
            {tag}
          </span>
        )}

        {/* Title */}
        <h3 className="text-xl sm:text-2xl font-display font-semibold text-stone-900 mb-1">
          {title}
        </h3>

        {/* Subtitle */}
        <p className="text-stone-600 text-sm mb-4">{subtitle}</p>

        {/* Description */}
        <p className="text-stone-700 text-sm mb-5 leading-relaxed">{description}</p>

        {/* Features */}
        <ul className="space-y-2.5 mb-6">
          {features.map((f) => (
            <li key={f} className="text-stone-700 text-sm flex items-start gap-2">
              <span className="text-amber-700 mt-0.5">▹</span>
              {f}
            </li>
          ))}
        </ul>

        {/* Tech */}
        <div className="flex flex-wrap gap-2 mb-6">
          {tech.map((t) => (
            <span key={t} className="px-3 py-1 bg-[#e8d8c0] text-[#7c4a2f] rounded-lg text-xs border border-[#cfb08b]">
              {t}
            </span>
          ))}
        </div>

        {/* Button */}
        <div className="pt-4 border-t border-[#d8c3a6]">
         {github && (
  <a
    href={github}
    target="_blank"
    rel="noopener noreferrer"
    className="inline-flex items-center gap-2 px-4 py-2 text-sm text-stone-700 border border-[#cdae87] rounded-lg"
  >
    <Github size={15} /> View Code
  </a>
)}

{live && (
  <a
    href={live}
    target="_blank"
    rel="noopener noreferrer"
    className="ml-3 inline-flex items-center gap-2 px-4 py-2 text-sm text-stone-700 border border-[#cdae87] rounded-lg"
  >
    <ExternalLink size={15} /> Live
  </a>
)}
        </div>
      </div>
    </div>
  );
}
