import React from "react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { ScrollAnimation } from "./ScrollAnimations";

interface PillarSectionProps {
  id: string;
  title: string;
  subtitle: string;
  body: string;
  testimonial?: {
    quote: string;
    author: string;
  };
  imageSrc: string;
  animationType: 'tree' | 'vault' | 'ritual';
  ctaText: string;
  ctaAction: string;
  reverse?: boolean;
  gradientFrom: string;
  gradientTo: string;
}

export const PillarSection: React.FC<PillarSectionProps> = ({
  id,
  title,
  subtitle,
  body,
  testimonial,
  imageSrc,
  animationType,
  ctaText,
  ctaAction,
  reverse = false,
  gradientFrom,
  gradientTo,
}) => {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: false, amount: 0.3 });

  return (
    <section
      ref={ref}
      id={id}
      className={`relative min-h-screen flex items-center py-20 bg-gradient-to-br ${gradientFrom} ${gradientTo} overflow-hidden`}
    >
      {/* Background texture */}
      <div className="absolute inset-0 opacity-[0.03] bg-[url('/heritage-texture.webp')] bg-cover mix-blend-overlay" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className={`grid lg:grid-cols-2 gap-12 lg:gap-16 items-center ${reverse ? 'lg:[&>*:first-child]:order-2' : ''}`}>
          
          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: reverse ? 50 : -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="space-y-8"
          >
            {/* Heroic Typography */}
            <div className="space-y-4">
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="font-heading text-4xl md:text-5xl font-bold text-white leading-[1.1] tracking-tight"
              >
                {title}
              </motion.h2>
              
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="text-lg text-[hsl(var(--text-secondary))] font-light italic leading-relaxed"
              >
                {subtitle}
              </motion.p>
            </div>

            {/* Body Text */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-lg text-[hsl(var(--text-secondary))] leading-8 max-w-[60ch]"
            >
              {body}
            </motion.p>

            {/* Testimonial Quote Bubble */}
            {testimonial && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="relative bg-[hsl(var(--soft-white))]/20 backdrop-blur-sm border border-[hsl(var(--text-secondary))]/20 rounded-2xl p-6 mt-8"
              >
                <div className="absolute -top-6 -left-6 w-12 h-12">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" className="w-full h-full" viewBox="0 0 100 100">
                    <g transform="scale(0.8) translate(10,10)">
                      <path d="M46.0632 6.55077C46.0632 7.55077 45.8132 8.3841 45.3132 9.05077C44.8132 9.55077 44.0632 9.96744 43.0632 10.3008C35.8966 13.1341 30.4799 16.9674 26.8132 21.8008C23.3132 26.4674 21.5632 31.6341 21.5632 37.3008C21.5632 38.9674 21.8132 40.5508 22.3132 42.0508C22.8132 43.5508 24.5632 46.7174 27.5632 51.5508L13.5632 40.3008C16.0632 39.3008 18.6466 38.8008 21.3132 38.8008C26.1466 38.8008 30.1466 40.3841 33.3132 43.5508C36.6466 46.7174 38.3132 50.8841 38.3132 56.0508C38.3132 62.2174 36.3132 67.0508 32.3132 70.5508C28.4799 73.8841 23.8966 75.5508 18.5632 75.5508C12.5632 75.5508 7.9799 73.3841 4.81323 69.0508C1.81323 64.7174 0.313233 59.3008 0.313233 52.8008C0.313233 44.1341 1.64657 36.5508 4.31323 30.0508C6.9799 23.3841 10.3966 17.8841 14.5632 13.5508C18.7299 9.21744 23.1466 5.96744 27.8132 3.80078C32.4799 1.46744 36.7299 0.300777 40.5632 0.300777C42.0632 0.300777 43.3132 1.05078 44.3132 2.55078C45.4799 3.8841 46.0632 5.21743 46.0632 6.55077ZM92.8132 6.55077C92.8132 7.55077 92.5632 8.3841 92.0632 9.05077C91.5632 9.55077 90.8132 9.96744 89.8132 10.3008C82.6466 13.1341 77.2299 16.9674 73.5632 21.8008C70.0632 26.4674 68.3132 31.6341 68.3132 37.3008C68.3132 38.9674 68.5632 40.5508 69.0632 42.0508C69.5632 43.5508 71.3132 46.7174 74.3132 51.5508L60.3132 40.3008C62.8132 39.3008 65.3966 38.8008 68.0632 38.8008C72.8966 38.8008 76.8966 40.3841 80.0632 43.5508C83.3966 46.7174 85.0632 50.8841 85.0632 56.0508C85.0632 62.2174 83.0632 67.0508 79.0632 70.5508C75.2299 73.8841 70.6466 75.5508 65.3132 75.5508C59.3132 75.5508 54.7299 73.3841 51.5632 69.0508C48.5632 64.7174 47.0632 59.3008 47.0632 52.8008C47.0632 44.1341 48.3966 36.5508 51.0632 30.0508C53.7299 23.3841 57.1466 17.8841 61.3132 13.5508C65.4799 9.21744 69.8966 5.96744 74.5632 3.80078C79.2299 1.46744 83.4799 0.300777 87.3132 0.300777C88.8132 0.300777 90.0632 1.05078 91.0632 2.55078C92.2299 3.8841 92.8132 5.21743 92.8132 6.55077Z" fill="#F4743A"/>
                    </g>
                  </svg>
                </div>
                <p className="text-white/90 italic text-lg leading-relaxed">
                  {testimonial.quote}
                </p>
                <p className="text-white/70 text-sm mt-3 font-medium">
                  — {testimonial.author}
                </p>
              </motion.div>
            )}

            {/* Contextual CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              <Button
                size="lg"
                className="bg-[hsl(var(--accent))] hover:bg-[hsl(var(--accent))]/90 text-white px-8 py-4 text-lg font-semibold shadow-2xl hover:shadow-3xl transform hover:scale-[1.02] transition-all duration-300"
                onClick={() => console.log(ctaAction)}
              >
                {ctaText}
              </Button>
            </motion.div>
          </motion.div>

          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: reverse ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="relative"
          >
            {/* Main Image */}
            <div className="relative aspect-[4/5] lg:aspect-[3/4] overflow-hidden">
              {/* Organic blob shape mask */}
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="w-full h-full rounded-2xl overflow-hidden"
              >
                <img
                  src={imageSrc}
                  alt={`${title} - emotional family moment`}
                  className="w-full h-full object-contain"
                  loading="lazy"
                />
              </motion.div>

              {/* Animated scroll trigger */}
              <ScrollAnimation type={animationType} inView={inView} />
            </div>

          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default PillarSection;