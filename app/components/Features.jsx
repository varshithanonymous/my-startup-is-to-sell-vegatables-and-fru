"use client";

import { motion } from "framer-motion";
import { content, design } from "../content";

export default function Features() {
  const features = content.features || [];
  const colors = design.colors || {};
  
  if (!features.length) return null;

  return (
    <section id="features" className="relative overflow-hidden py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="mb-16 text-center text-3xl font-bold sm:text-4xl">
          Powerful Features
        </h2>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="rounded-2xl border p-8 backdrop-blur-xl"
              style={{borderColor: colors.primary + '20'}}
            >
              <div className="mb-4 text-3xl">{feature.icon_concept || '✨'}</div>
              <h3 className="mb-3 text-xl font-semibold">{feature.title}</h3>
              <p className="opacity-70">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
