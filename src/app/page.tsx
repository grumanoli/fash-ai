"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function LandingPage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-6 relative overflow-hidden">
      {/* Subtle gradient background */}
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal via-warmgray/20 to-charcoal" />
      
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
      
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2 }}
        className="relative z-10 text-center max-w-4xl mx-auto"
      >
        {/* Social proof - editorial style */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="mb-12"
        >
          <span className="inline-block px-6 py-2 text-xs tracking-[0.3em] uppercase text-gold border border-gold/30">
            Saved $4,700 on photoshoot costs instantly
          </span>
        </motion.div>

        {/* Main heading - Playfair Display for editorial feel */}
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="font-display text-5xl md:text-7xl lg:text-8xl font-medium text-ivory leading-[0.9] mb-8"
        >
          The #1 AI Platform
          <br />
          <span className="text-gold">for Fashion Visuals</span>
        </motion.h1>

        {/* Subheading */}
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.8 }}
          className="font-body text-lg md:text-xl text-ivory/60 mb-16 max-w-2xl mx-auto leading-relaxed"
        >
          Used by <span className="text-ivory">5,000+ fashion brands</span> to create 
          model photos & videos — without photoshoots
        </motion.p>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.8 }}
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
          transition={{ delay: 1.2, duration: 0.8 }}
          className="mt-20 flex items-center justify-center gap-8 text-ivory/40 text-sm tracking-wide"
        >
          <span>No credit card</span>
          <span className="w-1 h-1 bg-gold/50 rounded-full" />
          <span>2 minute setup</span>
          <span className="w-1 h-1 bg-gold/50 rounded-full" />
          <span>Cancel anytime</span>
        </motion.div>
      </motion.div>
    </main>
  );
}
