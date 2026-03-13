"use client";

import { motion } from "framer-motion";
import { Sparkles, Loader2 } from "lucide-react";

interface GenerateButtonProps {
    onClick: () => void;
    isLoading: boolean;
    label?: string;
}

export default function GenerateButton({ onClick, isLoading, label = "Hasilkan Ide Startup" }: GenerateButtonProps) {
    return (
        <motion.button
            whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(168, 85, 247, 0.4)" }}
            whileTap={{ scale: 0.95 }}
            onClick={onClick}
            disabled={isLoading}
            className={`relative group px-8 py-4 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-2xl font-bold text-xl text-white shadow-xl transition-all disabled:opacity-70 disabled:cursor-not-allowed overflow-hidden`}
        >
            <div className="flex items-center justify-center gap-3">
                {isLoading ? (
                    <>
                        <Loader2 className="w-6 h-6 animate-spin" />
                        <span>Sedang Memasak Ide...</span>
                    </>
                ) : (
                    <>
                        <Sparkles className="w-6 h-6 group-hover:animate-pulse" />
                        <span>{label}</span>
                    </>
                )}
            </div>

            {/* Gloss effect */}
            <div className="absolute top-0 -inset-full h-full w-1/2 z-5 block transform -skew-x-12 bg-gradient-to-r from-transparent to-white opacity-20 group-hover:animate-shine" />
        </motion.button>
    );
}
