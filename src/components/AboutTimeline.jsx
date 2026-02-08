import { useState } from "react";
import { portfolio } from "../data/portfolio";

export default function AboutTimeline() {
  const { about } = portfolio;

  const NOW = new Date().getFullYear();

  const items = [...about.items].sort((a, b) => {
    const aEnd = a.endYear ?? NOW;
    const bEnd = b.endYear ?? NOW;

    if (aEnd !== bEnd) return bEnd - aEnd; // newest END first
    return (b.startYear ?? 0) - (a.startYear ?? 0);
  });

  // Accordion: one open at a time. Use 0 to keep newest open by default.
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section id="about" className="mx-auto max-w-5xl px-4 py-16">
      <p className="text-white/60 mb-2">{about.title}</p>
      <h2 className="text-3xl font-semibold">{about.subtitle}</h2>

      <div className="mt-10 relative">
        {/* Center line */}
        <div className="absolute left-1/2 top-0 -translate-x-1/2 h-full w-px bg-white/15" />

        <div className="space-y-10">
          {items.map((item, idx) => {
            const isLeft = idx % 2 === 0;
            const isOpen = openIndex === idx;

            return (
              <div key={`${item.title}-${idx}`} className="relative grid md:grid-cols-2 gap-6">
                {/* LEFT */}
                <div className={isLeft ? "md:pr-10" : "md:pr-10 md:opacity-0 md:pointer-events-none"}>
                  {isLeft && (
                    <Card
                      item={item}
                      align="right"
                      isOpen={isOpen}
                      onToggle={() => setOpenIndex(isOpen ? null : idx)}
                    />
                  )}
                </div>

                {/* RIGHT */}
                <div className={!isLeft ? "md:pl-10" : "md:pl-10 md:opacity-0 md:pointer-events-none"}>
                  {!isLeft && (
                    <Card
                      item={item}
                      align="left"
                      isOpen={isOpen}
                      onToggle={() => setOpenIndex(isOpen ? null : idx)}
                    />
                  )}
                </div>

                {/* Dot */}
                <div
                  className={
                    "absolute top-6 -translate-x-1/2 " +
                    (isLeft ? "left-[48%] md:left-[49%]" : "left-[52%] md:left-[51%]")
                  }
                >
                  <div className="h-3 w-3 rounded-full bg-white" />
                  <div className="h-8 w-8 -mt-5 -ml-2.5 rounded-full bg-white/10 blur-sm" />
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-10 text-right text-white/50 text-sm">timeline</div>
      </div>
    </section>
  );
}

function Card({ item, align, isOpen, onToggle }) {
  const NOW = new Date().getFullYear();
  const end = item.endYear ?? "Present";
  const period = item.startYear ? `${item.startYear} - ${end}` : "";

  return (
    <div
      className={
        "rounded-2xl border border-white/10 bg-white/5 p-5 transition " +
        "hover:border-white/30 " +
        (isOpen ? "border-white/25" : "") +
        " " +
        (align === "right" ? "md:text-right" : "md:text-left")
      }
    >
      {/* Header (clickable) */}
      <button
        type="button"
        onClick={onToggle}
        className={"w-full text-left " + (align === "right" ? "md:text-right" : "md:text-left")}
        aria-expanded={isOpen}
      >
        <div className={"flex items-center gap-2 " + (align === "right" ? "md:justify-end" : "")}>
          <span className="text-white/50 text-sm">{period}</span>
          <span className="text-xs px-2 py-1 rounded-full bg-white/10 border border-white/10 text-white/80">
            {item.type}
          </span>

          {/* Chevron */}
          <span
            className={
              "ml-auto md:ml-2 inline-flex h-7 w-7 items-center justify-center rounded-full " +
              "border border-white/10 bg-white/5 text-white/70 " +
              "transition-transform duration-200 " +
              (isOpen ? "rotate-90" : "rotate-0") +
              (align === "right" ? " md:ml-2 md:mr-0" : "")
            }
          >
            &gt;
          </span>
        </div>

        {/* Always visible title */}
        <h3 className="mt-3 text-lg font-semibold leading-tight">{item.title}</h3>
      </button>

      {/* Body (accordion) */}
      <div
        className={[
          "grid transition-[grid-template-rows,opacity,margin-top] duration-200",
          isOpen ? "grid-rows-[1fr] opacity-100 mt-2" : "grid-rows-[0fr] opacity-0 mt-0",
        ].join(" ")}
      >
        <div className="overflow-hidden">
          {item.details ? (
            <p className="text-sm text-white/70 leading-relaxed">{item.details}</p>
          ) : null}
        </div>
      </div>
    </div>
  );
}
