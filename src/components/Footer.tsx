import Link from "next/link";
import { Github, Linkedin, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-[#d7c5aa] py-10">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="text-center md:text-left">
          <p className="text-stone-600 text-sm">
            © {new Date().getFullYear()} Aman Jha. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

