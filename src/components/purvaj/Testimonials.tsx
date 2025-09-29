import React from "react";
import t1 from "@/assets/Suraj_Abhay_Shikhare.jpg";
import t2 from "@/assets/fr_joseph-samuel.jpg";
import t3 from "@/assets/Mark-Warden-2.png";
import t4 from "@/assets/Raj-Singh-Sidhu.png";
import t5 from "@/assets/pic005.png";
import t6 from "@/assets/Naim-Abbasi.png";
import t7 from "@/assets/Farid-Nizami.png";
import { motion } from "framer-motion";
import { fadeUp, stagger } from "@/lib/motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
 
const testimonials = [
  {
    img: t1,
    name: " Pandit Suraj Abhay Shikre",
    location: "Trimbakeshwar",
    quote:
      "Hari Om. I am Suraj Abhay Shikre. For centuries, our family has served pilgrims at Trimbakeshwar. With Purvaj.com, we now connect people nationwide to their ancestral rituals and traditions.",
  },
  {
    img: t2,
    name: "Fr. Joseph Samuel Tharayil",
    location: "Adoor,Kerla",
    quote:
      "Today, many relationships in society are being lost, and we often forget who our brothers and sisters are. Purvaj.com is a blessing that helps us reconnect and restore these bonds. Best wishes.",
  },
  {
    img: t3,
    name: "Mark Warden",
    location: "ToLos Anglesronto",
    quote:
      "Making thousands of records available on purvaj will significantly help the future of researching ancestors in the Indian Subcontinent. I am so excited to use this website and share it with others! ",
  },
  {
    img: t4,
    name: "Raj Singh Sidhu",
    location: "California",
    quote:
      " I am excited that records for India  are being Digitized it will help so many people find their ancestors from India including me and everyone across the Diaspora",
  },
  {
    img: t5,
    name: "Peer Syeed Nabi Ahmed",
    location: "Dargah Hare Bhare Shah",
    quote:
      "Purvaj.com is a wonderful effort to bring people to spirituality and connect them to the roots of their culture. I pray to Allah tala that they can serve more sections of people.",
  },
  {
    img: t6,
    name: "Naim Abbasi ",
    location: "Dargah Matka Peer",
    quote:
      "For the coming generations this portal will prove to be very useful in understanding about their ancestor, even for us it started giving information unknown about our ancestors. I appreciate the thought and effort for a better tomorrow.",
  },
  {
    img: t7,
    name: "Farid Nizami",
    location: "Hazrat Nizamud-din-Aurliyah",
    quote:
      "People should join Purvaj.com so that they learn more about their religion culture. I urge more people to associate with this platform . as its purpose is a great relevance in the present era when people are moving away from their spiritual beliefs.",
  },
];

const Testimonials: React.FC = () => {
  const contentRef = React.useRef<HTMLDivElement | null>(null);
  const [current, setCurrent] = React.useState(0);
  const [offsets, setOffsets] = React.useState<number[]>([]);

  // Collect item offsets for transform targeting
  React.useEffect(() => {
    const el = contentRef.current;
    if (!el) return;
    const children = Array.from(el.children) as HTMLElement[];
    const newOffsets = children.map((child) => child.offsetLeft);
    setOffsets(newOffsets);
  }, []);

  // Recompute on resize (responsive widths)
  React.useEffect(() => {
    const onResize = () => {
      const el = contentRef.current;
      if (!el) return;
      const children = Array.from(el.children) as HTMLElement[];
      const newOffsets = children.map((child) => child.offsetLeft);
      setOffsets(newOffsets);
    };
    window.addEventListener("resize", onResize);
    window.addEventListener("orientationchange", onResize);
    return () => {
      window.removeEventListener("resize", onResize);
      window.removeEventListener("orientationchange", onResize);
    };
  }, []);

  const canPrev = current > 0;
  const canNext = current < testimonials.length - 1;

  const go = (dir: -1 | 1) => {
    setCurrent((c) => Math.min(testimonials.length - 1, Math.max(0, c + dir)));
  };

  const translateX = offsets[current] ? -offsets[current] : 0;

  return (
    <section id="testimonials" className="py-20 sm:py-24 lg:py-32 bg-[hsl(var(--body-white))]">
      <div className="max-w-screen-xl mx-auto px-2 sm:px-4 lg:px-6">
        <motion.header 
          className="mb-8 text-center"
          variants={stagger}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.2 }}
        >
          <motion.h2 variants={fadeUp} className="font-display text-4xl md:text-5xl text-[hsl(var(--ink))]">
            Community Voices
          </motion.h2>
          <motion.p variants={fadeUp} className="text-lg text-[hsl(var(--text-secondary))]">
            Faces and stories from every community, across India and the world.
          </motion.p>
        </motion.header>

        {/* Slider with arrows and no native scrollbar */}
        <div className="relative">
          {/* Viewport */}
          <div className="overflow-hidden">
            {/* Content track (transform-based) */}
            <motion.div
              ref={contentRef}
              className="flex gap-6 sm:gap-8 will-change-transform"
              style={{ transform: `translateX(${translateX}px)`, transition: "transform 500ms cubic-bezier(0.22,1,0.36,1)" }}
            >
              {testimonials.map((testimonial) => (
                <div
                  key={`${testimonial.name}-${testimonial.location}`}
                  className="shrink-0 w-[80%] sm:w-[40%] lg:w-[32%] px-1"
                >
                  <div className="group h-[320px] sm:h-[380px] lg:h-[400px] flex flex-col bg-[hsl(var(--soft-white))] border border-[hsl(var(--muted))] p-4 shadow-[0_8px_24px_rgba(0,0,0,.3)] hover:shadow-[0_12px_32px_rgba(0,0,0,.4)] transition-all duration-300">
                    <div className="overflow-hidden h-44 sm:h-48 lg:h-52 mb-2">
                      <img
                        src={testimonial.img}
                        alt={`${testimonial.name} from ${testimonial.location}`}
                        className="w-full h-full object-cover filter sepia-[.06] saturate-[1.1] group-hover:-translate-y-0.5 transition-transform duration-300"
                        loading="lazy"
                      />
                    </div>
                    <blockquote className="text-[hsl(var(--ink))] flex-1">
                      <span className="text-[hsl(var(--accent))] text-xl font-serif">"</span>
                      {testimonial.quote}
                    </blockquote>
                    <div className=" text-sm text-[hsl(var(--text-muted))]">
                      {testimonial.name}, {testimonial.location}
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Arrows */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-between">
            <button
              type="button"
              aria-label="Previous"
              onClick={() => go(-1)}
              disabled={!canPrev}
              className="pointer-events-auto -ml-6 sm:-ml-10 lg:-ml-16 p-2 rounded-full bg-[#151C28] border border-[hsl(var(--muted))]/50 shadow-lg hover:bg-[#747576] disabled:opacity-40 disabled:cursor-not-allowed transition"
            >
              <ChevronLeft className="h-5 w-5 text-[hsl(var(--ink))] " />
            </button>
            <button
              type="button"
              aria-label="Next"
              onClick={() => go(1)}
              disabled={!canNext}
              className="pointer-events-auto -mr-6 sm:-mr-10 lg:-mr-16 p-2 rounded-full bg-[#151C28]  border border-[hsl(var(--muted))]/50 shadow-lg hover:bg-[#747576] disabled:opacity-40 disabled:cursor-not-allowed transition"
            >
              <ChevronRight className="h-5 w-5 text-[hsl(var(--ink))]" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;