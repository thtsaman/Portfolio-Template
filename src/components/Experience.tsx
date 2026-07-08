import { experiences } from "@/lib/data";
import Image from "next/image";
import { BriefcaseBusiness } from "lucide-react";

export default function Experience() {
  return (
    <section id="experience" className="max-w-7xl mx-auto px-6 py-12 md:py-24">
      <div className="mb-8 md:mb-10">
        <h2 className="text-2xl md:text-3xl font-bold text-stone-900 flex items-center gap-2.5">
          <BriefcaseBusiness className="w-5 h-5 mt-1 text-[#8b5a2b]" />
          <span>Experience</span>
        </h2>
        <div className="mt-3 h-px w-full bg-gradient-to-r from-[#d8c4a6] via-[#e7d8c1] to-transparent" />
      </div>

      <div className="relative ml-2 sm:ml-4 border-l-2 border-[#dcc8a8]">
        {experiences.map((exp) => (
          <div
            key={exp.title}
            className="relative pl-6 sm:pl-8 pb-8 sm:pb-10 last:pb-0"
          >
            <div className="absolute left-0 top-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-amber-600 border-4 border-[#f5efe3]" />

            <article className="group relative overflow-hidden rounded-2xl border border-[#d8c4a6] bg-[#fbf6ee] shadow-[0_4px_18px_rgba(96,70,40,0.08)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_10px_28px_rgba(96,70,40,0.14)]">
              <div className="absolute top-0 left-0 right-0 h-px bg-[#d8c4a6]" />
              <div className="p-4 sm:p-6">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-5">
                  <div className="flex items-center gap-3 min-w-0">
                    {("logo" in exp && exp.logo) ? (
                      <div className="relative w-10 h-10 sm:w-11 sm:h-11 rounded-lg overflow-hidden border border-[#d8c4a6] bg-[#fffdf8] shrink-0">
                        <Image
                          src={exp.logo}
                          alt={`${exp.organization} logo`}
                          fill
                          sizes="120px"
                       className={`object-contain ${exp.logoClass ?? "scale-100"}`}                        />
                      </div>
                    ) : null}

                    <div className="min-w-0">
                      <h3 className="text-lg sm:text-xl font-bold text-stone-900 leading-tight">{exp.title}</h3>
                      <p className="text-stone-700 text-sm sm:text-base font-medium leading-snug">{exp.organization}</p>
                    </div>
                  </div>

                  <span className="self-start sm:self-auto shrink-0 text-xs sm:text-sm font-semibold text-amber-900 bg-[#f2e6d3] border border-[#dcc5a1] rounded-full px-3 py-1">
                    {exp.period}
                  </span>
                </div>

                {/* {"points" in exp && exp.points?.length ? (
                  <ul className="mt-3 sm:mt-4 ml-5 list-disc space-y-2 marker:text-amber-700">
                    {exp.points.slice(0, 2).map((point) => (
                     <li
                        key={point}
                       className="text-sm text-stone-700 leading-relaxed"
                        >
                       {point}
                       </li>
                    ))}
                  </ul>
                ) : null} */}
              </div>
            </article>
          </div>
        ))}
      </div>
    </section>
  );
}
