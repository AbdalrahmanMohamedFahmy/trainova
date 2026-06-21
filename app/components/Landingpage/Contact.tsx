"use client";

import React from "react";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer, buttonHover } from "./motionVariants";
import { ArrowRight, Mail, Send } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="relative py-24 px-6 bg-background">
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          {/* LEFT — CTA */}
          <motion.div variants={fadeInUp} className="space-y-8">
            <div>
              <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-6 text-foreground">
                Ready to Modernize <br className="hidden sm:block" />
                <span className="text-emerald-500">Your Club?</span>
              </h2>

              <p className="text-muted-foreground text-lg leading-relaxed max-w-lg">
                Join elite clubs already using Trainova to simplify performance
                analysis, reduce manual work, and make smarter decisions with
                data.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <motion.button
                variants={buttonHover}
                initial="initial"
                whileHover="hover"
                whileTap="tap"
                className="group flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-emerald-600 text-white font-semibold text-lg hover:bg-emerald-700 transition-colors shadow-xl shadow-emerald-900/20"
              >
                Get Started Now
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </motion.button>

              <motion.button
                variants={buttonHover}
                initial="initial"
                whileHover="hover"
                whileTap="tap"
                className="flex items-center justify-center gap-2 px-8 py-4 rounded-full border border-border bg-background/50 backdrop-blur-sm font-semibold text-lg hover:bg-muted/50 transition-colors"
              >
                <Mail className="w-5 h-5" />
                Contact Sales
              </motion.button>
            </div>

            <div className="pt-8 border-t border-border/50">
              <p className="text-sm text-muted-foreground">
                Trusted by 50+ innovative clubs worldwide
              </p>
            </div>
          </motion.div>

          {/* RIGHT — FORM */}
          <motion.div
            variants={fadeInUp}
            className="rounded-3xl border border-border/50 bg-background/40 backdrop-blur-xl p-8 lg:p-10 shadow-2xl shadow-black/5"
          >
            <div className="mb-8">
              <h3 className="text-2xl font-bold mb-2">Get Early Access</h3>
              <p className="text-muted-foreground">
                Be among the first to experience the platform.
              </p>
            </div>

            <form className="space-y-5">
              <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="space-y-5">
                <motion.div variants={fadeInUp}>
                  <label className="text-sm font-medium mb-2 block text-foreground/80">
                    Full Name
                  </label>
                  <input
                    type="text"
                    placeholder="John Doe"
                    className="w-full rounded-xl border border-border bg-background/50 px-4 py-3.5 outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 transition-all placeholder:text-muted-foreground/50"
                  />
                </motion.div>

                <motion.div variants={fadeInUp}>
                  <label className="text-sm font-medium mb-2 block text-foreground/80">
                    Club / Organization
                  </label>
                  <input
                    type="text"
                    placeholder="FC Example"
                    className="w-full rounded-xl border border-border bg-background/50 px-4 py-3.5 outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 transition-all placeholder:text-muted-foreground/50"
                  />
                </motion.div>

                <motion.div variants={fadeInUp}>
                  <label className="text-sm font-medium mb-2 block text-foreground/80">
                    Email Address
                  </label>
                  <input
                    type="email"
                    placeholder="john@club.com"
                    className="w-full rounded-xl border border-border bg-background/50 px-4 py-3.5 outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 transition-all placeholder:text-muted-foreground/50"
                  />
                </motion.div>

                <motion.div variants={fadeInUp} className="pt-2">
                  <motion.button
                    type="submit"
                    variants={buttonHover}
                    initial="initial"
                    whileHover="hover"
                    whileTap="tap"
                    className="w-full flex items-center justify-center gap-2 rounded-xl bg-emerald-600 text-white font-bold py-4 hover:bg-emerald-700 transition-colors shadow-lg shadow-emerald-900/20"
                  >
                    Request Access
                    <Send className="w-4 h-4 ml-1" />
                  </motion.button>
                </motion.div>
              </motion.div>
            </form>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
