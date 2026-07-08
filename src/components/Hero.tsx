"use client";
import Image from "next/image";
import { Github, Linkedin, Twitter, Mail } from "lucide-react";
import { personalInfo, socialLinks } from "@/lib/data";

const DevfolioIcon = ({ size = 20 }: { size?: number }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M20 12c0-4.4-3.6-8-8-8H4v16h8c4.4 0 8-3.6 8-8zM8 7h4c2.8 0 5 2.2 5 5s-2.2 5-5 5H8V7z" />
  </svg>
);

const iconMap: Record<string, React.ElementType> = { Github, Linkedin, Twitter, Mail, Devfolio: DevfolioIcon };

const techStack = [
  { name: "Next.js", logo: "https://cdn.simpleicons.org/nextdotjs/111111" },
  { name: "Kafka", logo: "https://cdn.simpleicons.org/apachekafka/231F20" },
  { name: "Docker", logo: "https://cdn.simpleicons.org/docker/2496ED" },
];

export default function Hero() {
  return (
    <section className="w-full min-h-auto lg:min-h-screen flex items-start lg:items-center justify-center px-6 pt-24 sm:pt-28 md:pt-[5.5rem] lg:pt-16 pb-6 lg:pb-0 relative">
      <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-[1.2fr_0.8fr] gap-8 lg:gap-14 items-center relative z-10">
        {/* Text */}
        <div className="text-center lg:text-left lg:max-w-3xl">
          {/* Mobile: Name + Image side by side */}
          <div className="flex items-center gap-5 sm:gap-6 justify-center lg:justify-start mb-3 lg:mb-0">
            {/* Mobile-only profile image */}
            <div className="relative w-16 h-16 sm:w-20 sm:h-20 flex-shrink-0 lg:hidden">
              <div className="relative w-full h-full rounded-full overflow-hidden border-2 border-[#cdb89a]">
                <Image
                  src="/profile.jpeg"
                  alt="Aman Jha"
                  fill
                  className="object-cover object-top"
                  priority
                />
              </div>
            </div>

            {/* Name */}
            <div>
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-stone-900 leading-[1.1] font-display">
                {personalInfo.name}
              </h1>

              {/* Title — shown inline on mobile */}
              <p className="text-lg md:text-xl font-medium bg-gradient-to-r from-amber-700 via-orange-700 to-rose-700 bg-clip-text text-transparent mt-1 lg:mt-3 font-display">
                Full Stack Engineer
              </p>
            </div>
          </div>

          {/* Value statement */}
          <p className="text-stone-700 text-base md:text-lg max-w-[320px] sm:max-w-[300px] lg:max-w-xl mx-auto lg:mx-0 leading-tight lg:leading-relaxed tracking-normal hyphens-none mt-4 lg:mt-6 mb-3 font-body">
            Distributed Systems • DevOps • AI-integrated Web Apps
          </p>

          {/* Availability badge */}
          <div className="inline-flex w-auto items-center gap-2 px-3 py-1.5 rounded-full bg-[#e4efe4]/60 border border-[#9bb89f]/50 text-[#2e6a39] text-sm mb-6 shadow-[0_0_12px_rgba(46,106,57,0.06)]">
            <span className="relative inline-flex h-[0.5625rem] w-[0.5625rem] items-center justify-center">
              <span className="absolute inline-flex h-full w-full rounded-full bg-[#2e6a39]/55 animate-[ping_0.7s_cubic-bezier(0,0,0.2,1)_infinite]" />
              <span className="relative inline-flex h-[0.5625rem] w-[0.5625rem] rounded-full bg-[#2e6a39] shadow-[0_0_10px_rgba(46,106,57,0.8)] animate-[pulse_0.55s_ease-in-out_infinite]" />
            </span>
            {personalInfo.status}
          </div>

          {/* Tech stack icons */}
          <div className="flex flex-wrap justify-center lg:justify-start mt-5 gap-4 mb-10">
            {techStack.map((tech) => {
              return (
                <div
                  key={tech.name}
                  className="flex items-center gap-2 px-3.5 py-2 bg-[#e1ccb0] border border-[#aa8259] rounded-xl text-[#3a2816] cursor-default hover:-translate-y-0.5 transition-transform duration-200"
                >
                  <img
                    src={tech.logo}
                    alt={`${tech.name} logo`}
                    className="w-4 h-4 object-contain"
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="text-xs font-medium font-body">{tech.name}</span>
                </div>
              );
            })}
          </div>

          {/* Social links */}
          <div className="flex justify-center lg:justify-start gap-3 mt-5 mb-9">
            {socialLinks.map((link) => {
              const Icon = iconMap[link.icon];
              return (
                <a
                  key={link.name}
                  href={link.href}
                  target={link.icon === "Mail" ? undefined : "_blank"}
                  rel={link.icon === "Mail" ? undefined : "noopener noreferrer"}
                  className="group relative w-10 h-10 sm:w-12 sm:h-12 inline-flex items-center justify-center rounded-xl bg-[#eadcc8]/70 border border-[#c4a680] text-stone-600 hover:text-stone-900 hover:border-[#9d7a52] hover:scale-110 hover:shadow-md hover:-translate-y-1 transition-all duration-200 cursor-pointer"
                  aria-label={link.name}
                >
                  <Icon size={18} />
                  <span className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 rounded-md bg-[#4d3622] px-2.5 py-1 text-[11px] font-medium text-[#fff7eb] opacity-0 transition-opacity duration-200 group-hover:opacity-100 whitespace-nowrap">
                    {link.name}
                  </span>
                </a>
              );
            })}
          </div>

          {/* CTA */}
          <div className="flex flex-wrap gap-3 justify-center lg:justify-start mt-7">
            <a href="#projects" className="px-5 sm:px-7 py-2.5 text-base bg-gradient-to-r from-[#7c4f2a] to-[#5f391d] text-[#fffaf3] font-semibold rounded-full font-body hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200">
              View Projects
            </a>
            <a href="#contact" className="px-5 sm:px-7 py-2.5 text-base border border-[#b99b76] text-stone-700 font-semibold rounded-full font-body hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
              Get in Touch
            </a>
          </div>
        </div>



        {/* Desktop-only Profile Image */}
        <div className="hidden lg:flex justify-center lg:justify-end">
          <div className="relative w-52 h-52 sm:w-56 sm:h-56 md:w-64 md:h-64 lg:w-[18rem] lg:h-[18rem] transition-transform duration-300 hover:scale-102">
            <div className="relative w-full h-full rounded-full overflow-hidden border-2 border-[#cdb89a]">
              <Image
                src="/profile.jpeg"
                alt="Aman Jha"
                fill
                className="object-cover object-top"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
