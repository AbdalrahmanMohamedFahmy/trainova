"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "./motionVariants";
import Logo from "../logo";

export default function Footer() {
  return (
    <footer className="border-t border-border mt-24 bg-background">
      <div className="max-w-6xl mx-auto px-6 py-12">

        {/* Top Footer */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-10"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={staggerContainer}
        >

          {/* Brand */}
          <motion.div variants={fadeInUp}>
            <div className="mb-4">
              <Logo />
            </div>

            <p className="text-sm text-muted-foreground leading-relaxed max-w-sm">
              Trainova helps football clubs simplify performance analysis,
              medical tracking, and decision-making through one unified platform.
            </p>
          </motion.div>

          {/* Navigation */}
          <motion.div variants={fadeInUp}>
            <h3 className="font-semibold mb-4">Product</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="#features" className="hover:text-emerald-500 transition-colors">
                  Features
                </Link>
              </li>
              <li>
                <Link href="#comparison" className="hover:text-emerald-500 transition-colors">
                  Comparison
                </Link>
              </li>
              <li>
                <Link href="#platform" className="hover:text-emerald-500 transition-colors">
                  Platform Preview
                </Link>
              </li>
              <li>
                <Link href="#contact" className="hover:text-emerald-500 transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </motion.div>

          {/* Company */}
          <motion.div variants={fadeInUp}>
            <h3 className="font-semibold mb-4">Company</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="#" className="hover:text-emerald-500 transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-emerald-500 transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-emerald-500 transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-emerald-500 transition-colors">
                  Support
                </Link>
              </li>
            </ul>
          </motion.div>
        </motion.div>

        {/* Bottom */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="border-t border-border mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3"
        >
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Trainova. All rights reserved.
          </p>

          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <Link href="#" className="hover:text-emerald-500 transition-colors">
              Twitter
            </Link>
            <Link href="#" className="hover:text-emerald-500 transition-colors">
              LinkedIn
            </Link>
            <Link href="#" className="hover:text-emerald-500 transition-colors">
              Email
            </Link>
          </div>
        </motion.div>

      </div>
    </footer>
  );
}
