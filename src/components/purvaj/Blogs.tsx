import React from "react";
import { Button } from "@/components/ui/button";
import b1 from "@/assets/blog-1.jpg";
import b2 from "@/assets/blog-2.jpg";
import b3 from "@/assets/blog-3.jpg";
import b4 from "@/assets/blog-4.jpg";
import { motion } from "framer-motion";
import { fadeUp, stagger } from "@/lib/motion";

const posts = [
  {
    img: b1,
    title: "What If You Could Talk to Your Grandparents Again?",
    excerpt:
      "Capture their stories, immortalize their wisdom, and pass on their legacy—so their voices live on.",
  },
  {
    img: b2,
    title: "Reconnect with Lost Family History",
    excerpt:
      "Forgotten names, sacred places, and cherished customs—rediscovered through ancient records.",
  },
  {
    img: b3,
    title: "The Traditions We Stopped Upholding—and What It’s Costing Us",
    excerpt:
      "Revive ancestral prayers and meaningful customs to reconnect generations.",
  },
  {
    img: b4,
    title: "Before the Photos Fade. Before the Voices Go Silent",
    excerpt:
      "Preserve voices, memories, and legacies—so your family’s essence endures forever.",
  },
];

const Blogs: React.FC = () => {
  return (
    <section id="blogs" className="py-20 sm:py-24 lg:py-32 bg-[hsl(var(--bg))]">
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.header 
          className="mb-8 text-center"
          variants={stagger}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.2 }}
        >
          <motion.h2 variants={fadeUp} className="font-display text-4xl md:text-5xl text-[hsl(var(--ink))]">Latest from Purvaj</motion.h2>
          <motion.p variants={fadeUp} className="text-lg text-[hsl(var(--text-secondary))]">
            Stories and insights to help you connect with your heritage.
          </motion.p>
        </motion.header>
        <motion.div 
          className="grid gap-6 md:grid-cols-2 lg:grid-cols-4"
          variants={stagger}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.2 }}
        >
          {posts.map((post) => (
            <motion.div 
              key={post.title} 
              variants={fadeUp}
              className="group bg-[hsl(var(--soft-white))] border border-[hsl(var(--muted))] overflow-hidden shadow-[0_8px_24px_rgba(0,0,0,.3)] hover:shadow-[0_12px_32px_rgba(0,0,0,.4)] transition-all duration-300"
            >
              <div className="aspect-[16/10] overflow-hidden">
                <img 
                  src={post.img} 
                  alt={post.title} 
                  className="w-full h-full object-cover filter sepia-[.04] saturate-[1.05] group-hover:scale-[1.03] transition-transform duration-500" 
                  loading="lazy" 
                />
              </div>
              <div className="p-5">
                <h3 className="font-display text-xl text-[hsl(var(--ink))] mb-2">{post.title}</h3>
                <p className="text-lg text-[hsl(var(--text-secondary))] mb-3">{post.excerpt}</p>
                <Button variant="link" className="p-0 h-auto text-[hsl(var(--accent))] group-hover:underline" asChild>
                  <a href="#" className="inline-flex items-center gap-2">
                    Read more
                    <svg className="h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </a>
                </Button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Blogs;
