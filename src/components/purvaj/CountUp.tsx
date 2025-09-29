import React from "react";

interface CountUpProps {
  end?: number;
  label?: string; // If provided, render this string instead of counting
  duration?: number; // ms
  prefix?: string;
  suffix?: string;
}

export const CountUp: React.FC<CountUpProps> = ({ end, label, duration = 1200, prefix = "", suffix = "" }) => {
  const ref = React.useRef<HTMLSpanElement | null>(null);
  const [inView, setInView] = React.useState(false);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.4 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  // If a label is provided, show it as-is (no animation)
  if (typeof label === "string" && label.length > 0) {
    return <span ref={ref}>{label}</span>;
  }

  const [value, setValue] = React.useState(0);
  React.useEffect(() => {
    if (!inView) return;
    if (typeof end !== "number") return;
    const start = performance.now();
    const step = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      setValue(Math.floor(p * end));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [inView, duration, end]);

  const formatted = typeof end === "number" ? value.toLocaleString() : "";
  return <span ref={ref}>{`${prefix}${formatted}${suffix}`}</span>;
};
