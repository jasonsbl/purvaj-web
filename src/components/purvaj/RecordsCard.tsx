import React from "react";

type RecordItem = {
  id: string;
  label: string;
  count: string;       // "100M", "500K" etc
  subtitle?: string;   // e.g., "(Bahi, Barot, 5 More)"
  color: string;       // Tailwind color class for the dot
};

type Props = {
  items: RecordItem[];
  className?: string;  // allow external positioning
  title?: string;      // optional header
};

export default function RecordsCard({ items, className = "", title }: Props) {
  return (
    <aside
      aria-label="Records coverage"
      className={`rounded-xl bg-white/95 backdrop-blur-md shadow-xl border border-black/5
                  px-5 py-4 w-[320px] max-w-[92vw] ${className}`}
      role="complementary"
    >
      {title && (
        <div className="mb-2 text-sm font-medium text-neutral-500">
          {title}
        </div>
      )}

      <ul className="space-y-3">
        {items.map((it) => (
          <li key={it.id} className="flex items-start justify-between gap-3">
            <div className="flex items-start gap-2">
              <span
                className={`mt-1 h-2.5 w-2.5 rounded-full ${it.color}`}
                aria-hidden="true"
              />
              <div className="leading-tight">
                <div className="font-semibold text-neutral-900">{it.label}</div>
                {it.subtitle && (
                  <div className="text-xs text-neutral-500">{it.subtitle}</div>
                )}
              </div>
            </div>
            <div className="text-neutral-900 font-semibold tabular-nums">
              {it.count}
            </div>
          </li>
        ))}
      </ul>
    </aside>
  );
}