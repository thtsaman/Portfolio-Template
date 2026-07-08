import { Download } from "lucide-react";

export default function ResumePage() {
  return (
    <main className="min-h-screen pt-20">
      <div className="max-w-5xl mx-auto px-6 py-12">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-stone-900">Resume</h1>
          <a
            href="/AmanJhaResume.pdf"
            download
            className="flex items-center gap-2 px-5 py-2.5 text-sm bg-gradient-to-r from-[#b88953] to-[#9d6c3f] text-[#fffaf3] font-medium rounded-full"
          >
            <Download size={16} />
            Download PDF
          </a>
        </div>

        <div
          className="bg-[#f8f1e6]/90 border border-[#d8c4a6] rounded-2xl overflow-hidden"
          style={{ boxShadow: "0 8px 32px rgba(101, 75, 45, 0.14)" }}
        >
          <iframe
            src="/AmanJhaResume.pdf"
            className="w-full h-[85vh] border-0"
            title="Aman Jha Resume"
          />
        </div>
      </div>
    </main>
  );
}
