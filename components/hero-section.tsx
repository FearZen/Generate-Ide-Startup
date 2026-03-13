"use client";

import { motion } from "framer-motion";

export default function HeroSection() {
    return (
        <div className="text-center space-y-6 max-w-2xl mx-auto px-4">
            <motion.h1
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="text-5xl md:text-7xl font-extrabold tracking-tight"
            >
                <span className="bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
                    Generator Ide Startup
                </span>
            </motion.h1>

            <motion.p
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
                className="text-xl md:text-2xl text-slate-300 font-medium italic"
            >
                &ldquo;Hasilkan ide startup berikutnya&hellip; atau ide paling absurd yang pernah ada.&rdquo;
            </motion.p>

            <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="text-slate-400 max-w-md mx-auto"
            >
                Tekan tombol di bawah untuk menghasilkan ide startup secara acak menggunakan kombinasi algoritma absurd.
            </motion.p>
        </div>
    );
}
