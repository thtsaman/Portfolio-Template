"use client";
import { useState } from "react";
import Image from "next/image";
import { Trophy, GraduationCap, MapPin, ZoomIn, X } from "lucide-react";
import { awards, education } from "@/lib/data";
import SectionHeading from "./SectionHeading";

export default function Awards() {
  const [modalImage, setModalImage] = useState<string | null>(null);

  return (
    <section id="awards" className="max-w-7xl mx-auto px-6 py-12 md:py-24">
      <SectionHeading>Awards & Education</SectionHeading>

      {/* Image Modal */}
      {modalImage && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#20160f]/80 p-6"
          onClick={() => setModalImage(null)}
        >
          <div
            className="relative max-w-4xl max-h-[90vh] w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setModalImage(null)}
              className="absolute -top-12 right-0 p-2 text-stone-200"
            >
              <X size={24} />
            </button>
            <div className="relative w-full h-[80vh] rounded-2xl overflow-hidden border border-[#d4b996]">
              <Image
                src={modalImage}
                alt="Preview"
                fill
                sizes="(max-width: 1024px) 100vw, 896px"
                className="object-contain"
              />
            </div>
          </div>
        </div>
      )}

      {/* Awards — Timeline style */}
      <div className="mb-16">
        <h3 className="text-lg font-semibold text-[#8b5a2b] mb-8 flex items-center gap-2">
          <Trophy size={18} /> Awards & Certifications
        </h3>
        <div className="relative ml-2 sm:ml-4 border-l-2 border-amber-500/20">
          {awards.map((award) => (
            <div
              key={award.title}
              className="relative pl-6 sm:pl-8 pb-8 sm:pb-10 last:pb-0"
            >
              <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-amber-600 border-4 border-[#f5efe3]" />
              <div
                className="bg-[#f8f1e6]/90 border border-[#d8c4a6] rounded-xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-5"
                style={{ boxShadow: "0 4px 20px rgba(101, 75, 45, 0.14)" }}
              >
                {award.image && (
                  <div
                    onClick={() => setModalImage(award.certificate || award.image!)}
                    className="relative w-20 h-20 md:w-24 md:h-24 flex-shrink-0 rounded-xl overflow-hidden border border-[#cfb08b] cursor-pointer group"
                  >
                    <Image
                      src={award.image}
                      alt={award.title}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-[#2f2419]/25 flex items-center justify-center">
                      <ZoomIn size={20} className="text-[#fff8ee]" />
                    </div>
                  </div>
                )}
                <div>
                  <h4 className="text-stone-900 font-medium text-sm">{award.title}</h4>
                  {award.description && (
                    <p className="text-stone-700 text-sm mt-1">{award.description}</p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Education */}
      <div>
        <h3 className="text-lg font-semibold text-[#446b4b] mb-8 flex items-center gap-2">
          <GraduationCap size={18} /> Education
        </h3>
        <div className="space-y-4">
          {education.map((edu) => (
            <div
              key={edu.degree}
              className="bg-[#f8f1e6]/90 border border-[#d8c4a6] rounded-xl p-4 sm:p-6 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-5"
              style={{ boxShadow: "0 4px 20px rgba(101, 75, 45, 0.14)" }}
            >
              <div className="relative w-14 h-14 flex-shrink-0 rounded-full overflow-hidden border border-[#cfb08b] bg-[#f3e8d8]">
                <Image
                  src="/NSEC_LOGO.webp"
                  alt="NSEC Logo"
                  fill
                  sizes="56px"
                  className="object-contain p-1"
                />
              </div>
              <div>
                <h4 className="text-stone-900 font-semibold text-lg">{edu.degree}</h4>
                <p className="text-stone-700 text-sm mt-1">{edu.institution}</p>
                <div className="flex flex-wrap items-center gap-4 mt-2">
                  <span className="text-stone-600 text-sm flex items-center gap-1">
                    <MapPin size={14} /> {edu.location}
                  </span>
                  <span className="text-amber-700 text-sm">{edu.period}</span>
                  <span className="text-stone-600 text-sm">CGPA: {edu.cgpa}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
