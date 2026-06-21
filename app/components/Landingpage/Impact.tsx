"use client";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "./motionVariants";

const impacts = [
  {
    value: "40%",
    title: "Reduction in Manual Reporting",
    description: "Save hours every week by automating data collection and reporting.",
  },
  {
    value: "30%",
    title: "Faster Performance Analysis",
    description: "Coaches get insights quicker and make decisions faster.",
  },
  {
    value: "1",
    title: "Unified Platform Instead of 5 Tools",
    description: "Everything your staff needs in one connected system.",
  },
  {
    value: "€0",
    title: "Hardware Required",
    description: "No expensive devices — works with what your club already has.",
  },
];

export default function Impact() {
  return (
    <section id="impact" className="relative py-24 px-6 bg-background">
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
            Impact
          </h3>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
            Real Results for Real Clubs
          </h2>

          <p className="text-lg text-muted-foreground leading-relaxed">
            Trainova helps small and mid-tier clubs work smarter, reduce manual
            effort, and make better data-driven decisions every day.
          </p>
        </motion.div>

        {/* Impact Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {impacts.map((item, index) => (
            <motion.div
              key={index}
              variants={fadeInUp}
              whileHover={{ scale: 1.05, transition: { duration: 0.2 } }}
              className="card-base p-6 rounded-2xl border border-border bg-background/60 backdrop-blur-sm text-center shadow-sm hover:shadow-xl transition-shadow duration-300"
            >
              <h3 className="text-4xl lg:text-5xl font-extrabold text-emerald-500 mb-3">
                {item.value}
              </h3>

              <h4 className="text-lg font-semibold mb-2">
                {item.title}
              </h4>

              <p className="text-sm text-muted-foreground leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
