"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "./motionVariants";

const previews = [
  {
    src: "/profile.png",
    title: "Player Performance Profile",
    description:
      "Complete player dossier with seven-dimension scoring, VAEP analytics, performance trends, radar visualization, percentile rankings, and position benchmarking — all in one screen.",
  },
  {
    src: "/profiles.png",
    title: "Squad Intelligence Dashboard",
    description:
      "Monitor workloads, track progression, analyze performance trends, and identify coaching priorities across the entire squad with predictive forecasting and risk alerts.",
  },
  {
    src: "/dashboard.png",
    title: "Team Command Center",
    description:
      "Instantly visualize team performance with a clean, intuitive dashboard that highlights strengths, weaknesses, trends, and actionable coaching insights at a glance.",
  },
];

export default function PlatformPreview() {
  return (
    <section id="platform" className="relative py-24 px-6 bg-background/50">
      <motion.div
        className="max-w-6xl mx-auto"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={staggerContainer}
      >
        {/* Heading */}
        <motion.div
          variants={fadeInUp}
          className="text-center max-w-3xl mx-auto mb-14"
        >
          <h3 className="text-emerald-500 font-semibold uppercase tracking-wider text-sm mb-3">
            Platform Preview
          </h3>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
            See Trainova in Action
          </h2>

          <p className="text-lg text-muted-foreground leading-relaxed">
            A powerful, intuitive football intelligence platform designed for
            coaches, analysts, and medical staff — not data scientists.
            Everything you need, exactly where you expect it.
          </p>
        </motion.div>

        {/* Preview Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {previews.map((item, index) => (
            <motion.div
              key={index}
              variants={fadeInUp}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
              className="group rounded-2xl overflow-hidden border border-border bg-background/60 backdrop-blur-sm shadow-sm hover:shadow-xl transition-shadow duration-300"
            >
              <div className="relative w-full aspect-video bg-[#080c16] overflow-hidden">
                <Image
                  src={item.src}
                  alt={item.title}
                  fill
                  className="object-contain group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="p-5">
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>

                <p className="text-sm text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          variants={fadeInUp}
          className="text-center mt-12"
        >
          <a
            href="/login"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-emerald-600 text-white font-semibold hover:bg-emerald-700 transition-colors shadow-lg shadow-emerald-900/20"
          >
            Access the Platform
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
