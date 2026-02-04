"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function LandingPage() {
  return (
    <main className="min-h-[100dvh] flex flex-col items-center justify-center px-6 relative overflow-hidden bg-[#FAFAFA]">
      {/* Subtle decorative elements */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#C9A227]/20 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#C9A227]/20 to-transparent" />
      
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="relative z-10 text-center max-w-4xl mx-auto"
      >
        {/* Social proof badge */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="mb-10"
        >
          <span className="inline-block px-5 py-2.5 text-xs tracking-[0.2em] uppercase text-[#C9A227] bg-[#C9A227]/10 rounded-full font-medium">
            ✦ Saved $4,700 on photoshoot costs
          </span>
        </motion.div>

        {/* Main heading */}
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="font-display text-4xl md:text-6xl lg:text-7xl font-medium text-gray-900 leading-[1.1] mb-6"
        >
          The #1 AI Platform
          <br />
          <span className="text-[#C9A227]">for Fashion Visuals</span>
        </motion.h1>

        {/* Subheading */}
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="font-body text-lg md:text-xl text-gray-500 mb-12 max-w-xl mx-auto leading-relaxed"
        >
          Used by <span className="text-gray-900 font-medium">5,000+ fashion brands</span> to create 
          model photos & videos — without photoshoots
        </motion.p>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.6 }}
        >
          <Link href="/onboarding">
            <button className="btn-editorial">
              Get Started
            </button>
          </Link>
        </motion.div>

        {/* Trust indicators */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.6 }}
          className="mt-16 flex flex-wrap items-center justify-center gap-6 text-gray-400 text-sm"
        >
          <span className="flex items-center gap-2">
            <span className="text-green-500">✓</span> No credit card
          </span>
          <span className="flex items-center gap-2">
            <span className="text-green-500">✓</span> 2 minute setup
          </span>
          <span className="flex items-center gap-2">
            <span className="text-green-500">✓</span> Cancel anytime
          </span>
        </motion.div>
      </motion.div>
    </main>
  );
}
