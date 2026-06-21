"use client";

import { ArrowRightIcon, BarChart3, Shield, TrendingUp } from "lucide-react";
import Link from "next/link";
import React from "react";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer, buttonHover } from "./motionVariants";

export default function Hero() {
  return (
    <section className="relative min-h-[95vh] flex items-center justify-center px-6 py-24 overflow-hidden">
      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src="/video1.mp4" type="video/mp4" />
      </video>

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/70" />

      {/* Content */}
      <motion.div
        className="relative z-10 max-w-5xl mx-auto text-center space-y-8"
        initial="hidden"
        animate="visible"
        variants={staggerContainer}
      >
        {/* Badge */}
        <motion.div
          variants={fadeInUp}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm font-medium"
        >
          <BarChart3 className="w-4 h-4" />
          Football Intelligence Platform
        </motion.div>

        <motion.h1
          variants={fadeInUp}
          className="text-4xl sm:text-5xl lg:text-7xl font-extrabold leading-[1.1] tracking-tight text-white"
        >
          Turn Football Data Into
          <span className="block text-emerald-400">
            Winning Decisions
          </span>
        </motion.h1>

        <motion.p
          variants={fadeInUp}
          className="text-lg lg:text-xl text-gray-300 leading-relaxed max-w-3xl mx-auto"
        >
          One unified intelligence platform for ambitious football clubs. 
          Analyze match performance, monitor player fitness, predict injury risk, 
          and make smarter coaching decisions — all in one place.
        </motion.p>

        {/* Feature Pills */}
        <motion.div
          variants={fadeInUp}
          className="flex flex-wrap justify-center gap-3"
        >
          {[
            "Match Analysis",
            "Performance Tracking",
            "Injury Prediction",
            "Tactical Review",
            "Fitness Monitoring",
            "Squad Intelligence",
          ].map((item) => (
            <span
              key={item}
              className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-gray-300 text-sm"
            >
              {item}
            </span>
          ))}
        </motion.div>

        {/* Buttons */}
        <motion.div
          variants={fadeInUp}
          className="flex flex-col sm:flex-row gap-4 justify-center pt-4"
        >
          <motion.div variants={buttonHover} whileHover="hover" whileTap="tap">
            <Link
              href="/login"
              className="group flex items-center justify-center gap-2 bg-emerald-600 text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-900/30"
            >
              Access Platform
              <ArrowRightIcon className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>

          <motion.div variants={buttonHover} whileHover="hover" whileTap="tap">
            <Link
              href="#features"
              className="flex items-center justify-center px-8 py-4 rounded-full font-semibold text-lg border border-white/20 text-white hover:bg-white/10 transition-colors"
            >
              Explore Features
            </Link>
          </motion.div>
        </motion.div>

        {/* Stats */}
        <motion.div
          variants={fadeInUp}
          className="flex flex-col sm:flex-row justify-center gap-10 pt-10"
        >
          {[
            { value: "500+", label: "Players Monitored", icon: TrendingUp },
            { value: "50+", label: "Clubs Using Platform", icon: Shield },
            { value: "98%", label: "Staff Satisfaction", icon: BarChart3 },
          ].map((stat, i) => {
            const Icon = stat.icon;
            return (
              <div key={i} className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center">
                  <Icon className="w-5 h-5 text-emerald-400" />
                </div>
                <div className="text-left">
                  <h3 className="text-2xl font-bold text-emerald-400">
                    {stat.value}
                  </h3>
                  <span className="text-sm text-gray-400">{stat.label}</span>
                </div>
              </div>
            );
          })}
        </motion.div>
      </motion.div>
    </section>
  );
}
