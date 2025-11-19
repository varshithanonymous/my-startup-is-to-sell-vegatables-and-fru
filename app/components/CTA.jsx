"use client";

import { motion } from "framer-motion";
import { content, design } from "../content";

export default function CTA() {
  const colors = design.colors || {};

  return (
    <section id="cta" className="relative overflow-hidden py-32">
      <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold sm:text-5xl">
          Ready to get started?
        </h2>
        <motion.a
          whileHover={{ scale: 1.1 }}
          href="#"
          className="rounded-2xl mt-10 inline-block px-12 py-5 text-xl font-bold"
          style={{background: `linear-gradient(135deg, ${colors.primary}, ${colors.secondary})`, color: '#fff'}}
        >
          {content.primary_cta}
        </motion.a>
      </div>
    </section>
  );
}
