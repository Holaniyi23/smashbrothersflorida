export function Marquee({ text }: { text: string }) {
  return (
    <section className="bg-[var(--color-red-deep)] text-[var(--color-white)] overflow-hidden">
      <div className="py-3">
        <div className="flex items-center gap-4">
          <span className="font-black text-[var(--color-gold)] tracking-wider text-xl">â€¢</span>
          <div id="marquee-content" className="marquee-track animate-[marquee_25s_linear_infinite]">
            <span className="marquee-item">{text}</span>
            <span className="marquee-item">{text}</span>
            <span className="marquee-item">{text}</span>
            <span className="marquee-item">{text}</span>
          </div>
          <span className="font-black text-[var(--color-gold)] tracking-wider text-xl">â€¢</span>
        </div>
      </div>
    </section>
  );
}

