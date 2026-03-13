"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import HeroSection from "../components/hero-section";
import GenerateButton from "../components/generate-button";
import ResultCard from "../components/result-card";
import { generateStartupIdea } from "../lib/generator";
import { StartupIdea } from "../types/startup";

export default function Home() {
  const [idea, setIdea] = useState<StartupIdea | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleGenerate = async () => {
    setIsLoading(true);

    // Simulate thinking/generating for UX
    await new Promise((resolve) => setTimeout(resolve, 1500));

    const newIdea = generateStartupIdea();
    setIdea(newIdea);
    setIsLoading(false);

    // Trigger confetti for high score ideas
    if (newIdea.score >= 8) {
      confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 },
        colors: ["#a855f7", "#3b82f6", "#ec4899"],
      });
    }
  };

  return (
    <main className="min-h-screen relative overflow-hidden flex flex-col items-center justify-center p-6 md:p-24 space-y-12">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full -z-10 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-600/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-600/20 rounded-full blur-[120px]" />
      </div>

      <HeroSection />

      <div className="w-full flex flex-col items-center gap-12 max-w-4xl mx-auto">
        <GenerateButton onClick={handleGenerate} isLoading={isLoading} />

        <ResultCard idea={idea} isLoading={isLoading} />
      </div>

      <footer className="mt-auto pt-12 pb-8 flex flex-col items-center gap-2">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="text-slate-400 text-sm font-medium"
        >
          Made with ✨ by <span className="text-purple-400 font-bold">Fernanda Wawang Azraqi</span>
        </motion.p>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="text-slate-600 text-xs text-center max-w-xs"
        >
          Dibuat hanya untuk bersenang-senang. Tidak bertanggung jawab jika ide startup ini benar-benar menjadi unicorn.
        </motion.p>
      </footer>
    </main>
  );
}
