"use client";

import { useState, useEffect, useRef } from "react";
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
  const containerRef = useRef<HTMLDivElement>(null);

  // Scroll to top when step changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    if (containerRef.current) {
      containerRef.current.scrollTop = 0;
    }
  }, [step]);

  const next = () => step < TOTAL_STEPS && setStep(step + 1);
  
  const toggleGoal = (id: string) => {
    setSelectedGoals(prev => 
      prev.includes(id) ? prev.filter(g => g !== id) : [...prev, id]
    );
  };

  const canProceed = () => {
    if (step === 2) return selectedGoals.length > 0;
    if (step === 3) return !!selectedStyle;
    return true;
  };

  return (
    <main className="min-h-[100dvh] bg-[#FAFAFA] flex flex-col" ref={containerRef}>
      {/* Progress - fixed top */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between">
          <span className="text-gray-400 text-sm tracking-wider">Step {step} of {TOTAL_STEPS}</span>
          <div className="flex-1 mx-6 h-1 bg-gray-100 rounded-full relative overflow-hidden">
            <motion.div 
              className="absolute top-0 left-0 h-full bg-[#C9A227] rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${(step / TOTAL_STEPS) * 100}%` }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            />
          </div>
          <span className="text-[#C9A227] text-sm font-medium">{Math.round((step / TOTAL_STEPS) * 100)}%</span>
        </div>
      </div>

      {/* Content - scrollable area */}
      <div className="flex-1 pt-20 pb-32 px-6 overflow-y-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="w-full max-w-3xl mx-auto min-h-[60vh] flex flex-col justify-center"
          >
            {/* Step 1: Intro */}
            {step === 1 && (
              <div className="text-center py-8">
                <motion.div 
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.1 }}
                  className="w-20 h-20 mx-auto mb-10 border-2 border-[#C9A227]/30 rounded-full flex items-center justify-center bg-white shadow-sm"
                >
                  <span className="text-[#C9A227] text-3xl">✦</span>
                </motion.div>
                <h1 className="font-display text-4xl md:text-5xl text-gray-900 mb-6 leading-tight">
                  You're About to Transform
                  <br /><span className="text-[#C9A227]">Your Brand's Visuals</span>
                </h1>
                <p className="text-gray-500 text-lg mb-8 max-w-md mx-auto">
                  In the next few steps, we'll learn about your goals and style preferences.
                </p>
              </div>
            )}

            {/* Step 2: Goals */}
            {step === 2 && (
              <div className="py-4">
                <div className="text-center mb-8">
                  <h1 className="font-display text-3xl md:text-4xl text-gray-900 mb-2">What are your goals?</h1>
                  <p className="text-gray-400">Select all that apply</p>
                </div>
                <div className="grid grid-cols-1 gap-3 max-w-lg mx-auto">
                  {goals.map((goal, i) => (
                    <motion.button
                      key={goal.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.03 }}
                      onClick={() => toggleGoal(goal.id)}
                      className={`card-editorial text-left flex items-center gap-4 ${
                        selectedGoals.includes(goal.id) ? "selected" : ""
                      }`}
                    >
                      <span className={`text-lg ${selectedGoals.includes(goal.id) ? "text-[#C9A227]" : "text-gray-300"}`}>
                        {selectedGoals.includes(goal.id) ? "●" : "○"}
                      </span>
                      <span className="text-gray-700">{goal.label}</span>
                    </motion.button>
                  ))}
                </div>
              </div>
            )}

            {/* Step 3: Style */}
            {step === 3 && (
              <div className="py-4">
                <div className="text-center mb-8">
                  <h1 className="font-display text-3xl md:text-4xl text-gray-900 mb-2">
                    What style of visuals?
                  </h1>
                  <p className="text-gray-400">Choose your aesthetic direction</p>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-5 gap-3 max-w-2xl mx-auto">
                  {styles.map((style, i) => (
                    <motion.button
                      key={style.id}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.02 }}
                      onClick={() => setSelectedStyle(style.id)}
                      className={`style-card aspect-[4/5] flex items-end justify-center pb-4 ${
                        selectedStyle === style.id ? "selected" : ""
                      }`}
                    >
                      <span className={`text-sm tracking-wide ${
                        selectedStyle === style.id ? "text-[#C9A227] font-medium" : "text-gray-500"
                      }`}>
                        {style.label}
                      </span>
                    </motion.button>
                  ))}
                </div>
              </div>
            )}

            {/* Step 4: A/B Testing */}
            {step === 4 && (
              <div className="text-center py-8">
                <div className="flex items-center justify-center gap-6 mb-10">
                  <motion.div 
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    className="w-28 h-40 bg-white border-2 border-gray-200 rounded-xl flex items-center justify-center relative shadow-sm"
                  >
                    <span className="text-4xl text-gray-200">A</span>
                    <span className="absolute -top-2 -left-2 w-6 h-6 bg-[#C9A227] text-white text-xs flex items-center justify-center rounded-full font-medium">A</span>
                  </motion.div>
                  <span className="text-gray-300 text-xl">vs</span>
                  <motion.div 
                    initial={{ x: 20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    className="w-28 h-40 bg-white border-2 border-gray-200 rounded-xl flex items-center justify-center relative shadow-sm"
                  >
                    <span className="text-4xl text-gray-200">B</span>
                    <span className="absolute -top-2 -right-2 w-6 h-6 bg-[#C9A227] text-white text-xs flex items-center justify-center rounded-full font-medium">B</span>
                  </motion.div>
                </div>
                <h1 className="font-display text-3xl md:text-4xl text-gray-900 mb-4">
                  Boost Conversions with <span className="text-[#C9A227]">A/B Testing</span>
                </h1>
                <p className="text-gray-500 text-lg max-w-md mx-auto">
                  Test your product on multiple models and styles to see what converts best.
                </p>
              </div>
            )}

            {/* Step 5: Video */}
            {step === 5 && (
              <div className="text-center py-8">
                <motion.div 
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="w-56 h-32 mx-auto mb-10 bg-white border-2 border-gray-200 rounded-2xl flex items-center justify-center relative shadow-sm overflow-hidden"
                >
                  <div className="w-12 h-12 border-2 border-[#C9A227] rounded-full flex items-center justify-center bg-white">
                    <span className="text-[#C9A227] ml-1">▶</span>
                  </div>
                  <div className="absolute bottom-3 left-3 right-3 h-1 bg-gray-100 rounded-full">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: "60%" }}
                      transition={{ duration: 1, delay: 0.3 }}
                      className="h-full bg-[#C9A227] rounded-full" 
                    />
                  </div>
                </motion.div>
                <h1 className="font-display text-3xl md:text-4xl text-gray-900 mb-4">
                  From Visuals to <span className="text-[#C9A227]">Viral Content</span>
                </h1>
                <p className="text-gray-500 text-lg max-w-md mx-auto">
                  Transform your AI-generated shots into engaging videos for your campaigns.
                </p>
              </div>
            )}

            {/* Step 6: Cost Savings */}
            {step === 6 && (
              <div className="text-center py-8">
                <div className="flex items-center justify-center gap-8 mb-10">
                  <motion.div 
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    className="text-center"
                  >
                    <div className="w-20 h-20 bg-red-50 border-2 border-red-100 rounded-2xl flex items-center justify-center mb-3">
                      <span className="text-3xl">📷</span>
                    </div>
                    <span className="text-gray-400 text-sm block">Traditional</span>
                    <p className="text-red-400 line-through font-medium">$5,000+</p>
                  </motion.div>
                  <motion.span 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2 }}
                    className="text-[#C9A227] text-2xl"
                  >→</motion.span>
                  <motion.div 
                    initial={{ x: 20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    className="text-center"
                  >
                    <div className="w-20 h-20 bg-amber-50 border-2 border-[#C9A227]/20 rounded-2xl flex items-center justify-center mb-3">
                      <span className="text-3xl">✦</span>
                    </div>
                    <span className="text-gray-400 text-sm block">Fash.Studio</span>
                    <p className="text-[#C9A227] font-semibold text-lg">$50</p>
                  </motion.div>
                </div>
                <h1 className="font-display text-3xl md:text-4xl text-gray-900 mb-4">
                  Cut Costs by <span className="text-[#C9A227]">99%</span>
                </h1>
                <p className="text-gray-500 text-lg max-w-md mx-auto">
                  No booking, no waiting. Just upload & get results in seconds.
                </p>
              </div>
            )}

            {/* Step 7: Templates */}
            {step === 7 && (
              <div className="py-4">
                <div className="text-center mb-8">
                  <h1 className="font-display text-3xl md:text-4xl text-gray-900 mb-2">Steal Our Prompts</h1>
                  <p className="text-gray-400">Tap a card, jump straight into generation</p>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-2xl mx-auto">
                  {templates.map((t, i) => (
                    <motion.div
                      key={t}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.04 }}
                      className="template-card aspect-[3/4] flex items-end justify-center pb-4"
                    >
                      <span className="text-gray-500 text-sm">{t}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}

            {/* Step 8: Pricing */}
            {step === 8 && (
              <div className="py-4">
                <div className="text-center mb-6">
                  <h1 className="font-display text-3xl md:text-4xl text-gray-900 mb-2">
                    Join Thousands of Brands
                  </h1>
                  <p className="text-gray-400">Elevating their visuals</p>
                </div>
                
                {/* Metrics */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8 max-w-lg mx-auto">
                  {[
                    { label: "Photoshoot Cost", value: "-90%" },
                    { label: "Faster Visuals", value: "10×" },
                    { label: "More Sales", value: "+50%" },
                    { label: "Better Ads", value: "+200%" },
                  ].map((m, i) => (
                    <motion.div 
                      key={i} 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.05 }}
                      className="metric-card text-center"
                    >
                      <p className="text-[#C9A227] text-xl font-display font-semibold">{m.value}</p>
                      <p className="text-gray-400 text-xs mt-1">{m.label}</p>
                    </motion.div>
                  ))}
                </div>

                {/* Billing toggle */}
                <div className="flex justify-center mb-6">
                  <div className="inline-flex bg-gray-100 rounded-full p-1">
                    <button 
                      onClick={() => setBilling("monthly")}
                      className={`px-5 py-2 text-sm rounded-full transition-all ${
                        billing === "monthly" ? "bg-white shadow-sm text-gray-900" : "text-gray-500"
                      }`}
                    >
                      Monthly
                    </button>
                    <button 
                      onClick={() => setBilling("yearly")}
                      className={`px-5 py-2 text-sm rounded-full transition-all ${
                        billing === "yearly" ? "bg-white shadow-sm text-gray-900" : "text-gray-500"
                      }`}
                    >
                      Yearly <span className="text-[#C9A227] text-xs ml-1">50% off</span>
                    </button>
                  </div>
                </div>

                {/* Price */}
                <div className="bg-white border-2 border-[#C9A227]/20 rounded-2xl p-6 mb-6 max-w-xs mx-auto text-center shadow-sm">
                  <p className="text-gray-400 line-through text-lg">
                    ${billing === "yearly" ? "199.99" : "19.99"}
                  </p>
                  <p className="text-gray-900 text-4xl font-display font-semibold">
                    ${billing === "yearly" ? "99.99" : "9.99"}
                    <span className="text-base text-gray-400 font-normal">/{billing === "yearly" ? "year" : "month"}</span>
                  </p>
                </div>

                <p className="text-gray-400 text-sm text-center">🛡️ 30-day money-back guarantee</p>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Fixed bottom button */}
      <div className="fixed bottom-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-t border-gray-100">
        <div className="max-w-4xl mx-auto px-6 py-4">
          <button 
            onClick={next}
            disabled={!canProceed()}
            className="btn-editorial w-full"
          >
            {step === 8 ? "Start Free Trial" : "Continue"}
          </button>
        </div>
      </div>
    </main>
  );
}
