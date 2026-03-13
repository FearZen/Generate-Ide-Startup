"use client";

import { motion } from "framer-motion";

interface ScoreBadgeProps {
    score: number;
    category: string;
}

export default function ScoreBadge({ score, category }: ScoreBadgeProps) {
    const getColors = () => {
        if (score >= 8) return "bg-green-500/20 text-green-400 border-green-500/50";
        if (score >= 5) return "bg-yellow-500/20 text-yellow-400 border-yellow-500/50";
        return "bg-red-500/20 text-red-400 border-red-500/50";
    };

    const getEmoji = () => {
        if (score >= 8) return "🚀";
        if (score >= 5) return "💡";
        return "😅";
    };

    return (
        <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className={`flex flex-col items-center gap-1 px-4 py-2 rounded-xl border ${getColors()} backdrop-blur-sm`}
        >
            <div className="flex items-center gap-2 font-bold text-lg">
                <span>{getEmoji()}</span>
                <span>Skor: {score.toFixed(1)} / 10</span>
            </div>
            <div className="text-xs font-medium uppercase tracking-wider opacity-80">
                {category}
            </div>
        </motion.div>
    );
}
