import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: "Your Name | Your Role",
  description:
    "A short template description for a personal portfolio website.",
  openGraph: {
    title: "Your Name | Your Role",
    description:
      "A short open graph description for a personal portfolio template.",
    url: "https://your-site.example",
    siteName: "Your Portfolio",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Your Name | Your Role",
    description:
      "A short Twitter card description for a personal portfolio template.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="font-body bg-[var(--background)] text-[var(--foreground)] antialiased">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}





