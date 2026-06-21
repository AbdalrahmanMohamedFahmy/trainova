"use client";

import {
  Camera,
  Activity,
  HeartPulse,
  Dumbbell,
  Search,
  BarChart3,
  Goal,
  GitCompareArrows,
  LineChart,
  ShieldAlert,
  ClipboardList,
  Users,
} from "lucide-react";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "./motionVariants";

const features = [
  {
    icon: Camera,
    title: "Match & Video Analysis",
    description:
      "Tag key events, review plays, and break down matches with integrated video tools. Analyze formations, pass networks, and tactical patterns.",
    highlight: true,
  },
  {
    icon: Goal,
    title: "Performance Scoring",
    description:
      "Multi-dimensional player ratings across passing, shooting, positioning, pressing, movement, physical, and defensive metrics — with VAEP analytics.",
    highlight: true,
  },
  {
    icon: LineChart,
    title: "Predictive Analytics",
    description:
      "Forecast player performance trajectories, predict injury risk using acute:chronic workload ratio, and identify trends before they affect match results.",
    highlight: true,
  },
  {
    icon: Activity,
    title: "Player Performance Tracking",
    description:
      "Monitor individual and team KPIs across every match and training session. Track momentum, consistency, and form over the season.",
  },
  {
    icon: HeartPulse,
    title: "Medical & Injury Management",
    description:
      "Track injuries, recovery timelines, phased rehabilitation plans, and medical history. Analytics reveal injury patterns to inform prevention strategies.",
  },
  {
    icon: Dumbbell,
    title: "Fitness & Load Monitoring",
    description:
      "Balance training intensity and prevent overuse injuries with load vs. capacity monitoring. Track physical capacity tests over time.",
  },
  {
    icon: GitCompareArrows,
    title: "Head-to-Head Comparison",
    description:
      "Compare any two players across multiple performance dimensions with radar charts, stat tables, and automated winner determination.",
  },
  {
    icon: ShieldAlert,
    title: "Alerts & Risk Detection",
    description:
      "Automatic alerts for declining performance, fatigue concerns, injury risk spikes, and players falling below baseline expectations.",
  },
  {
    icon: ClipboardList,
    title: "Match Intelligence",
    description:
      "Detailed match logs with xG timelines, event analysis, possession breakdowns, and tactical formation review for every game.",
  },
  {
    icon: Search,
    title: "Scouting System",
    description:
      "Evaluate and compare potential signings with structured scouting reports, similarity analysis, and position benchmarking.",
  },
  {
    icon: BarChart3,
    title: "Reports & Dashboards",
    description:
      "Role-specific dashboards for coaches, fitness staff, medical team, and analysts. Auto-generated reports for faster decision-making.",
  },
  {
    icon: Users,
    title: "Squad Intelligence",
    description:
      "Aggregated squad predictions, season trend analysis, coaching priority generation, and squad health overview in one place.",
  },
];

export default function Features() {
  return (
    <section id="features" className="relative py-24 px-6 scroll-mt-32">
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
            Core Features
          </h3>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
            Everything Your Club Needs
          </h2>

          <p className="text-lg text-muted-foreground leading-relaxed">
            Twelve powerful modules working together to deliver a professional-grade
            football intelligence platform — from match analysis to injury
            prevention to squad planning.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <motion.div
                key={index}
                variants={fadeInUp}
                whileHover={{ y: -5, transition: { duration: 0.2 } }}
                className={`card-base p-6 rounded-2xl border bg-background/60 backdrop-blur-sm shadow-sm hover:shadow-xl transition-shadow duration-300 ${
                  feature.highlight
                    ? "border-emerald-500/20 hover:border-emerald-500/40"
                    : "border-border"
                }`}
              >
                <div
                  className={`w-11 h-11 rounded-xl flex items-center justify-center mb-4 ${
                    feature.highlight
                      ? "bg-emerald-500/15"
                      : "bg-emerald-500/10"
                  }`}
                >
                  <Icon
                    className={`w-5 h-5 ${
                      feature.highlight ? "text-emerald-400" : "text-emerald-500"
                    }`}
                  />
                </div>

                <h3 className="text-xl font-semibold mb-2">
                  {feature.title}
                </h3>

                <p className="text-muted-foreground leading-relaxed text-sm">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
