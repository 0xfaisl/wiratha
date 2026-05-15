export default function Header() {
  return (
    <header className="text-center pt-10 pb-6">
      <h1 className="font-arabic text-[72px] font-bold text-clay-deep leading-none" lang="ar">
        وراثة
      </h1>
      <p className="font-display text-[20px] tracking-[8px] uppercase text-terracotta mt-3 font-semibold">
        WIRATHA
      </p>

      <div className="flex items-center justify-center gap-4 mt-6 mb-4">
        <div className="h-px w-20 bg-gradient-to-r from-transparent to-border-warm" />
        <svg viewBox="0 0 24 24" className="w-4 h-4 text-terracotta/50" fill="none" stroke="currentColor" strokeWidth="0.75" aria-hidden="true">
          <rect x="4" y="4" width="16" height="16" />
          <rect x="4" y="4" width="16" height="16" transform="rotate(45 12 12)" />
        </svg>
        <div className="h-px w-20 bg-gradient-to-l from-transparent to-border-warm" />
      </div>

      <p className="text-[14px] text-text-muted tracking-[2px] uppercase font-sans font-medium">
        Culinary Heritage Resurrector
      </p>
    </header>
  );
}
