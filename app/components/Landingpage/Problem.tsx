"use client";


import {
  Database,
  ClipboardList,
  CircleDollarSign,
  HeartPulse,
} from "lucide-react";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "./motionVariants";

const problems = [
  {
    icon: Database,
    title: "Fragmented Data",
    description:
      "Player stats, medical records, and match analysis live in separate systems with no unified view.",
  },
  {
    icon: ClipboardList,
    title: "Manual Tracking",
    description:
      "Coaches still rely on Excel sheets and handwritten notes, wasting time and missing critical insights.",
  },
  {
    icon: CircleDollarSign,
    title: "Elite Tools Are Too Expensive",
    description:
      "Most professional analytics platforms are priced for elite clubs, leaving smaller teams behind.",
  },
  {
    icon: HeartPulse,
    title: "No Medical–Performance Connection",
    description:
      "Injury data and performance metrics are disconnected, making prevention and workload management difficult.",
  },
];

export default function Problem() {
  return (
    <section className="relative py-24 px-6 bg-background">
      <motion.div
        className="max-w-6xl mx-auto"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={staggerContainer}
      >

        {/* Heading */}
        <motion.div variants={fadeInUp} className="text-center max-w-3xl mx-auto mb-14">
          <h3 className="text-emerald-500 font-semibold uppercase tracking-wider text-sm mb-3">
            The Problem
          </h3>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
            Small Football Clubs Are Being Left Behind
          </h2>

          <p className="text-muted-foreground text-lg leading-relaxed">
            While elite teams use powerful analytics to gain competitive
            advantages, small and mid-tier clubs are forced to work with
            outdated tools and disconnected workflows.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {problems.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={index}
                variants={fadeInUp}
                whileHover={{ y: -5, transition: { duration: 0.2 } }}
                className="card-base p-6 rounded-2xl border border-border bg-background/60 backdrop-blur-sm shadow-sm hover:shadow-xl transition-shadow duration-300"
              >
                <div className="w-11 h-11 rounded-xl bg-emerald-500/10 flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5 text-emerald-500" />
                </div>

                <h3 className="text-xl font-semibold mb-2">
                  {item.title}
                </h3>

                <p className="text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
