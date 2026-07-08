export default function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-8 md:mb-14">
      <div className="h-px w-full bg-gradient-to-r from-transparent via-[#cdb494]/70 to-transparent mb-6 md:mb-14" />
      <h2 className="text-2xl md:text-3xl font-bold text-stone-900 flex items-center gap-3 font-display">
        <span>{children}</span>
        <span className="flex-1 h-px bg-gradient-to-r from-[#cdb494] to-transparent" />
      </h2>
    </div>
  );
}
