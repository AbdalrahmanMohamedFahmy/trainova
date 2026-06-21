"use client";

import Logo from "../logo";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer, hoverLift } from "./motionVariants";

const steps = [
  {
    number: "1",
    title: "Match Data",
    description: "Collect key performance metrics and match events in a single dashboard.",
  },
  {
    number: "2",
    title: "Player Profiles",
    description: "Build complete player records including stats, medical history, and progress trends.",
  },
  {
    number: "3",
    title: "Reports",
    description: "Generate actionable insights for coaches and staff in real-time.",
  },
  {
    number: "4",
    title: "Smarter Decisions",
    description: "Turn data into confident decisions on and off the pitch.",
  },
];

export default function Solution() {
  return (
    <section className="relative py-28 px-6 bg-background/50">
      <motion.div
        className="max-w-7xl mx-auto"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={staggerContainer}
      >

        {/* Heading */}
        <motion.div variants={fadeInUp} className="text-center max-w-3xl mx-auto mb-20">
          <h3 className="text-emerald-500 font-semibold uppercase tracking-wider text-sm mb-3">
            The Solution
          </h3>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
            Introducing <span className="inline-block"><Logo /></span>
          </h2>

          <p className="text-lg text-muted-foreground leading-relaxed">
            One unified platform to collect, analyze, and act on your club’s
            data — from match day performance to the medical room.
          </p>
        </motion.div>

        {/* Steps Flow */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 items-stretch relative">
          {steps.map((step, index) => (
            <motion.div key={index} variants={fadeInUp} className="relative h-full">
              
              <motion.div
                whileHover="hover"
                custom={{ lift: -6, scale: 1.03 }}
                variants={hoverLift}
                className="p-6 rounded-2xl border border-border bg-background/60 backdrop-blur-sm shadow-md hover:shadow-2xl transition-shadow duration-300 h-full flex flex-col"
              >
                {/* Step number */}
                <div className="w-10 h-10 rounded-full bg-emerald-500/10 text-emerald-500 font-bold flex items-center justify-center mb-4">
                  {step.number}
                </div>

                <h3 className="text-xl font-semibold mb-2">{step.title}</h3>

                <p className="text-muted-foreground leading-relaxed text-sm">
                  {step.description}
                </p>
              </motion.div>

              {/* Arrow (desktop only) */}
              {index !== steps.length - 1 && (
                <div className="hidden lg:flex absolute -right-4 top-1/2 -translate-y-1/2 text-muted-foreground/40 z-10">
                  <ArrowRight className="w-6 h-6" />
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
