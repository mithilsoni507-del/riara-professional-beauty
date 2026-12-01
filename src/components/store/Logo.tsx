export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`flex flex-col items-center leading-none ${className}`}>
      <span className="font-display text-2xl font-semibold tracking-[0.32em] sm:text-[1.7rem]">RIARA</span>
      <span className="mt-0.5 text-[9px] font-medium uppercase tracking-[0.5em] text-rose">Professional</span>
    </span>
  );
}
