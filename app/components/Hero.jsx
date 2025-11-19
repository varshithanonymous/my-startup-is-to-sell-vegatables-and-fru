"use client";

import { motion } from "framer-motion";
import { content, design } from "../content";
import dynamic from "next/dynamic";
import { Suspense } from "react";

const HeroCanvas = dynamic(() => import("./HeroCanvas"), { 
  ssr: false,
  loading: () => <div className="pointer-events-none absolute inset-0 -z-10" />
});

export default function Hero({ heroImage }) {
  const colors = design.colors || {};
  
  return (
    <section className="gradient-mesh relative min-h-screen overflow-hidden">
      <Suspense fallback={<div className="pointer-events-none absolute inset-0 -z-10" />}>
        <HeroCanvas />
      </Suspense>
      
      <div className="relative z-10 mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:items-center lg:gap-16 lg:px-8 lg:py-32">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-7xl">
            <span className="bg-gradient-to-r bg-clip-text text-transparent"
                  style={{backgroundImage: `linear-gradient(135deg, ${colors.primary}, ${colors.secondary})`}}>
              {content.hero_headline}
            </span>
          </h1>
          <p className="text-lg opacity-80 sm:text-xl">
            {content.hero_subheadline}
          </p>
          <div className="flex flex-wrap gap-4">
            <motion.a
              whileHover={{ scale: 1.05 }}
              href="#cta"
              className="rounded-2xl px-8 py-4 text-lg font-semibold"
              style={{background: `linear-gradient(135deg, ${colors.primary}, ${colors.secondary})`, color: '#fff'}}
            >
              {content.primary_cta}
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
