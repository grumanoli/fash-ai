"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const TOTAL_STEPS = 8;

const goals = [
  { id: "premium", label: "Make my brand look more premium", icon: "◆" },
  { id: "photos", label: "Create professional model photos instantly", icon: "◆" },
  { id: "conversions", label: "Increase conversions on my product pages", icon: "◆" },
  { id: "costs", label: "Reduce photoshoot costs and time", icon: "◆" },
  { id: "catalog", label: "Produce consistent visuals for my entire catalog", icon: "◆" },
  { id: "social", label: "Create high-fashion content for ads and social", icon: "◆" },
  { id: "testing", label: "Test multiple models and looks (A/B testing)", icon: "◆" },
  { id: "launch", label: "Launch products faster with ready-made visuals", icon: "◆" },
];

const styles = [
  { id: "studio", label: "Studio" },
  { id: "street", label: "Street" },
  { id: "editorial", label: "Editorial" },
  { id: "lifestyle", label: "Lifestyle" },
  { id: "minimalist", label: "Minimalist" },
  { id: "bold", label: "Bold" },
  { id: "natural", label: "Natural" },
  { id: "luxury", label: "Luxury" },
  { id: "casual", label: "Casual" },
  { id: "avantgarde", label: "Avant-garde" },
];

const templates = [
  "Outfit Check", "The Approach", "Runway Walk", "Studio Poise", 
  "Doberman Gaze", "Face Rush", "Turn Around"
];

export default function OnboardingPage() {
  const [step, setStep] = useState(1);
  const [selectedGoals, setSelectedGoals] = useState<string[]>([]);
  const [selectedStyle, setSelectedStyle] = useState("");
  const [billing, setBilling] = useState<"yearly" | "monthly">("yearly");

  const next = () => step < TOTAL_STEPS && setStep(step + 1);
  
  const toggleGoal = (id: string) => {
    setSelectedGoals(prev => 
      prev.includes(id) ? prev.filter(g => g !== id) : [...prev, id]
    );
  };

  return (
    <main className="min-h-screen bg-charcoal">
      {/* Progress */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-charcoal/90 backdrop-blur-sm border-b border-ivory/10">
        <div className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between">
          <span className="text-ivory/40 text-sm tracking-wider">Step {step} of {TOTAL_STEPS}</span>
          <div className="flex-1 mx-8 h-px bg-ivory/10 relative">
            <motion.div 
              className="absolute top-0 left-0 h-full bg-gold"
              initial={{ width: 0 }}
              animate={{ width: `${(step / TOTAL_STEPS) * 100}%` }}
            />
          </div>
          <span className="text-gold text-sm">{Math.round((step / TOTAL_STEPS) * 100)}%</span>
        </div>
      </div>

      {/* Content */}
      <div className="pt-24 pb-12 px-6 min-h-screen flex items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="w-full max-w-3xl"
          >
            {/* Step 1: Intro */}
            {step === 1 && (
              <div className="text-center">
                <div className="w-20 h-20 mx-auto mb-10 border border-gold/50 rounded-full flex items-center justify-center">
                  <span className="text-gold text-3xl">✦</span>
                </div>
                <h1 className="font-display text-4xl md:text-6xl text-ivory mb-6">
                  You're About to Transform
                  <br /><span className="text-gold">Your Brand's Visuals</span>
                </h1>
                <p className="text-ivory/50 text-lg mb-12 max-w-xl mx-auto">
                  In the next few steps, we'll learn about your goals and style preferences.
                </p>
                <button onClick={next} className="btn-editorial">Next →</button>
              </div>
            )}

            {/* Step 2: Goals */}
            {step === 2 && (
              <div className="text-center">
                <h1 className="font-display text-4xl md:text-5xl text-ivory mb-4">What are your goals?</h1>
                <p className="text-ivory/40 mb-10">Select all that apply</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
                  {goals.map((goal, i) => (
                    <motion.button
                      key={goal.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.05 }}
                      onClick={() => toggleGoal(goal.id)}
                      className={`card-editorial text-left flex items-center gap-4 ${
                        selectedGoals.includes(goal.id) ? "selected" : ""
                      }`}
                    >
                      <span className={`text-lg ${selectedGoals.includes(goal.id) ? "text-gold" : "text-ivory/30"}`}>
                        {goal.icon}
                      </span>
                      <span className="text-ivory/80">{goal.label}</span>
                    </motion.button>
                  ))}
                </div>
                <button 
                  onClick={next} 
                  disabled={selectedGoals.length === 0}
                  className={`btn-editorial ${selectedGoals.length === 0 ? "opacity-40" : ""}`}
                >
                  Next →
                </button>
              </div>
            )}

            {/* Step 3: Style */}
            {step === 3 && (
              <div className="text-center">
                <h1 className="font-display text-4xl md:text-5xl text-ivory mb-4">
                  What style of visuals?
                </h1>
                <p className="text-ivory/40 mb-10">Choose your aesthetic direction</p>
                <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-10">
                  {styles.map((style, i) => (
                    <motion.button
                      key={style.id}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.03 }}
                      onClick={() => setSelectedStyle(style.id)}
                      className={`aspect-[4/5] flex items-end justify-center pb-4 border transition-all ${
                        selectedStyle === style.id 
                          ? "border-gold bg-gold/10" 
                          : "border-ivory/10 hover:border-ivory/30"
                      }`}
                    >
                      <span className={`text-sm tracking-wide ${
                        selectedStyle === style.id ? "text-gold" : "text-ivory/60"
                      }`}>
                        {style.label}
                      </span>
                    </motion.button>
                  ))}
                </div>
                <button 
                  onClick={next}
                  disabled={!selectedStyle}
                  className={`btn-editorial ${!selectedStyle ? "opacity-40" : ""}`}
                >
                  Next →
                </button>
              </div>
            )}

            {/* Step 4: A/B Testing */}
            {step === 4 && (
              <div className="text-center">
                <div className="flex items-center justify-center gap-8 mb-10">
                  <div className="w-32 h-44 border border-ivory/20 flex items-center justify-center relative">
                    <span className="text-4xl opacity-30">A</span>
                    <span className="absolute -top-3 -left-3 w-6 h-6 bg-gold text-charcoal text-xs flex items-center justify-center">A</span>
                  </div>
                  <span className="text-ivory/30 text-2xl">vs</span>
                  <div className="w-32 h-44 border border-ivory/20 flex items-center justify-center relative">
                    <span className="text-4xl opacity-30">B</span>
                    <span className="absolute -top-3 -right-3 w-6 h-6 bg-gold text-charcoal text-xs flex items-center justify-center">B</span>
                  </div>
                </div>
                <h1 className="font-display text-4xl md:text-5xl text-ivory mb-6">
                  Boost Conversions with <span className="text-gold">A/B Testing</span>
                </h1>
                <p className="text-ivory/50 text-lg mb-12 max-w-xl mx-auto">
                  Test your product on multiple models and styles to see what works best.
                </p>
                <button onClick={next} className="btn-editorial">Next →</button>
              </div>
            )}

            {/* Step 5: Video */}
            {step === 5 && (
              <div className="text-center">
                <div className="w-64 h-36 mx-auto mb-10 border border-ivory/20 flex items-center justify-center relative">
                  <div className="w-12 h-12 border border-gold rounded-full flex items-center justify-center">
                    <span className="text-gold ml-1">▶</span>
                  </div>
                  <div className="absolute bottom-3 left-3 right-3 h-1 bg-ivory/10">
                    <div className="w-1/2 h-full bg-gold" />
                  </div>
                </div>
                <h1 className="font-display text-4xl md:text-5xl text-ivory mb-6">
                  From Visuals to <span className="text-gold">Viral Content</span>
                </h1>
                <p className="text-ivory/50 text-lg mb-12 max-w-xl mx-auto">
                  Transform your AI-generated shots into engaging videos for your campaigns.
                </p>
                <button onClick={next} className="btn-editorial">Next →</button>
              </div>
            )}

            {/* Step 6: Cost Savings */}
            {step === 6 && (
              <div className="text-center">
                <div className="flex items-center justify-center gap-10 mb-10">
                  <div className="text-center">
                    <div className="w-24 h-24 border border-red-500/30 flex items-center justify-center mb-3">
                      <span className="text-3xl">📷</span>
                    </div>
                    <span className="text-ivory/40 text-sm">Traditional</span>
                    <p className="text-red-400 line-through">$5,000+</p>
                  </div>
                  <span className="text-gold text-3xl">→</span>
                  <div className="text-center">
                    <div className="w-24 h-24 border border-gold/30 flex items-center justify-center mb-3">
                      <span className="text-3xl">✦</span>
                    </div>
                    <span className="text-ivory/40 text-sm">Fash.Studio</span>
                    <p className="text-gold font-semibold">$50</p>
                  </div>
                </div>
                <h1 className="font-display text-4xl md:text-5xl text-ivory mb-6">
                  Cut Costs by <span className="text-gold">99%</span>
                </h1>
                <p className="text-ivory/50 text-lg mb-12 max-w-xl mx-auto">
                  No booking, no waiting. Just upload & get results in seconds.
                </p>
                <button onClick={next} className="btn-editorial">Next →</button>
              </div>
            )}

            {/* Step 7: Templates */}
            {step === 7 && (
              <div className="text-center">
                <h1 className="font-display text-4xl md:text-5xl text-ivory mb-2">Steal Our Prompts</h1>
                <p className="text-ivory/40 mb-10">Tap a card, jump straight into generation</p>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-10">
                  {templates.map((t, i) => (
                    <motion.div
                      key={t}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.05 }}
                      className="aspect-[3/4] border border-ivory/10 hover:border-gold/50 transition-colors flex items-end justify-center pb-4 cursor-pointer"
                    >
                      <span className="text-ivory/60 text-sm">{t}</span>
                    </motion.div>
                  ))}
                </div>
                <button onClick={next} className="btn-editorial">Next →</button>
              </div>
            )}

            {/* Step 8: Pricing */}
            {step === 8 && (
              <div className="text-center">
                <h1 className="font-display text-4xl md:text-5xl text-ivory mb-4">
                  Join Thousands of Brands
                </h1>
                <p className="text-ivory/40 mb-8">Elevating their visuals</p>
                
                {/* Metrics */}
                <div className="grid grid-cols-4 gap-4 mb-10">
                  {[
                    { label: "Photoshoot Cost", value: "-90%" },
                    { label: "Faster Visuals", value: "10×" },
                    { label: "More Sales", value: "+50%" },
                    { label: "Better Ads", value: "+200%" },
                  ].map((m, i) => (
                    <div key={i} className="border border-ivory/10 p-4">
                      <p className="text-gold text-2xl font-display">{m.value}</p>
                      <p className="text-ivory/40 text-xs mt-1">{m.label}</p>
                    </div>
                  ))}
                </div>

                {/* Billing toggle */}
                <div className="inline-flex border border-ivory/10 mb-8">
                  <button 
                    onClick={() => setBilling("monthly")}
                    className={`px-6 py-2 text-sm ${billing === "monthly" ? "bg-gold text-charcoal" : "text-ivory/60"}`}
                  >
                    Monthly
                  </button>
                  <button 
                    onClick={() => setBilling("yearly")}
                    className={`px-6 py-2 text-sm ${billing === "yearly" ? "bg-gold text-charcoal" : "text-ivory/60"}`}
                  >
                    Yearly <span className="text-xs ml-1">(50% off)</span>
                  </button>
                </div>

                {/* Price */}
                <div className="border border-gold/30 p-8 mb-8 max-w-sm mx-auto">
                  <p className="text-ivory/40 line-through text-lg">
                    ${billing === "yearly" ? "199.99" : "19.99"}
                  </p>
                  <p className="text-ivory text-5xl font-display">
                    ${billing === "yearly" ? "99.99" : "9.99"}
                    <span className="text-lg text-ivory/40">/{billing === "yearly" ? "year" : "month"}</span>
                  </p>
                </div>

                <button className="btn-editorial">Start Free Trial</button>
                <p className="text-ivory/30 text-sm mt-6">🛡️ 30-day money-back guarantee</p>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </main>
  );
}
