"use client";
import { Check, X } from "lucide-react";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "./motionVariants";

const rows = [
  {
    feature: "Cost",
    trainova: "Affordable SaaS",
    elite: "€10,000+ / year",
  },
  {
    feature: "Ease of Use",
    trainova: "Built for coaches",
    elite: "Requires specialists",
  },
  {
    feature: "All-in-One System",
    trainova: true,
    elite: false,
  },
  {
    feature: "Built for Small Clubs",
    trainova: true,
    elite: false,
  },
  {
    feature: "Hardware Required",
    trainova: "None",
    elite: "Often required",
  },
];

export default function Comparison() {
  return (
    <section id="compare" className="relative py-24 px-6 bg-background/50">
      <motion.div
        className="max-w-5xl mx-auto"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={staggerContainer}
      >

        {/* Heading */}
        <motion.div variants={fadeInUp} className="text-center max-w-3xl mx-auto mb-14">
          <h3 className="text-emerald-500 font-semibold uppercase tracking-wider text-sm mb-3">
            Comparison
          </h3>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
            Trainova vs Traditional Tools
          </h2>

          <p className="text-lg text-muted-foreground leading-relaxed">
            See why clubs are moving away from fragmented, expensive solutions
            and switching to a unified platform built specifically for coaches.
          </p>
        </motion.div>

        {/* Table */}
        <motion.div
          variants={fadeInUp}
          className="overflow-hidden rounded-2xl border border-border bg-background/60 backdrop-blur-sm shadow-sm"
        >
          <table className="w-full text-left">
            <thead className="border-b border-border bg-muted/20">
              <tr>
                <th className="p-4 text-sm font-semibold text-muted-foreground">
                  Feature
                </th>
                <th className="p-4 text-sm font-semibold text-emerald-500">
                  Trainova
                </th>
                <th className="p-4 text-sm font-semibold text-muted-foreground">
                  Elite Tools
                </th>
              </tr>
            </thead>

            <motion.tbody variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              {rows.map((row, index) => (
                <motion.tr
                  key={index}
                  variants={fadeInUp}
                  whileHover={{ backgroundColor: "rgba(255,255,255,0.02)" }}
                  className="border-b border-border last:border-none transition-colors"
                >
                  <td className="p-4 font-medium">{row.feature}</td>

                  <td className="p-4">
                    {typeof row.trainova === "boolean" ? (
                      row.trainova ? (
                        <Check className="w-5 h-5 text-emerald-500" />
                      ) : (
                        <X className="w-5 h-5 text-red-500" />
                      )
                    ) : (
                      <span className="text-foreground">{row.trainova}</span>
                    )}
                  </td>

                  <td className="p-4 text-muted-foreground">
                    {typeof row.elite === "boolean" ? (
                      row.elite ? (
                        <Check className="w-5 h-5 text-emerald-500" />
                      ) : (
                        <X className="w-5 h-5 text-red-500" />
                      )
                    ) : (
                      row.elite
                    )}
                  </td>
                </motion.tr>
              ))}
            </motion.tbody>
          </table>
        </motion.div>
      </motion.div>
    </section>
  );
}
