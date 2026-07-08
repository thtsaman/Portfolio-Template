"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Download } from "lucide-react";
import { navLinks } from "@/lib/data";

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    let rafId: number;
    const handleScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => setScrolled(window.scrollY > 20));
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 ${
        scrolled
          ? "bg-[#f5efe3]/90 border-b border-[#d7c5aa]/80 backdrop-blur-md"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 h-16">
        <Link href="/" className="text-lg font-bold text-stone-900 font-display">
          Aman Jha
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname?.startsWith(link.href);
            return (
              <Link
                key={link.name}
                href={link.href as any}
                className="relative text-sm font-medium font-body"
              >
                <span
                  className={isActive ? "text-amber-700" : "text-stone-600"}
                >
                  {link.name}
                </span>
                {isActive && (
                  <span className="absolute inset-x-0 -bottom-1.5 h-1 rounded-full bg-amber-700" />
                )}
              </Link>
            );
          })}
          <a
            href="/AmanJhaResume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-2 text-sm bg-gradient-to-r from-[#b88953] to-[#9d6c3f] text-[#fffaf3] font-semibold rounded-full font-body"
          >
            <Download size={14} />
            Resume
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden text-stone-600 hover:text-stone-900"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-[#f5efe3]/95 border-b border-[#d7c5aa]/80">
          <div className="px-6 py-4 flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href as any}
                onClick={() => setMobileOpen(false)}
                className="text-stone-700"
              >
                {link.name}
              </Link>
            ))}
            <a
              href="/AmanJhaResume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 text-sm bg-[#ead9c0] text-[#7a4d24] border border-[#cfae87] rounded-lg w-fit"
            >
              <Download size={14} />
              Resume
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
