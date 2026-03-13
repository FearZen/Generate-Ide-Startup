"use client";

import { motion } from "framer-motion";
import { Twitter } from "lucide-react";
import { StartupIdea } from "../types/startup";

interface ShareButtonProps {
    idea: StartupIdea;
}

export default function ShareButton({ idea }: ShareButtonProps) {
    const handleShare = () => {
        const text = `Saya baru saja menghasilkan ide startup:

${idea.name} — ${idea.idea}

Skor: ${idea.score} 🚀

Dibuat dengan Startup Idea Generator!`;

        const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}`;
        window.open(url, "_blank");
    };

    return (
        <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleShare}
            className="flex items-center gap-2 px-4 py-2 bg-sky-500 hover:bg-sky-600 border border-sky-400/50 rounded-lg transition-colors text-white text-sm font-medium"
        >
            <Twitter className="w-4 h-4" />
            <span>Bagikan</span>
        </motion.button>
    );
}
