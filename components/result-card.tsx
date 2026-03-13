"use client";

import { motion, AnimatePresence } from "framer-motion";
import { StartupIdea } from "../types/startup";
import ScoreBadge from "./score-badge";
import CopyButton from "./copy-button";
import ShareButton from "./share-button";
import { Quote } from "lucide-react";

interface ResultCardProps {
    idea: StartupIdea | null;
    isLoading: boolean;
}

export default function ResultCard({ idea, isLoading }: ResultCardProps) {
    if (isLoading) {
        return (
            <div className="w-full max-w-2xl mx-auto min-h-[400px] flex items-center justify-center rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl">
                <div className="relative">
                    <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                        className="w-16 h-16 border-4 border-purple-500/20 border-t-purple-500 rounded-full"
                    />
                    <motion.div
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                        className="absolute inset-0 flex items-center justify-center text-2xl"
                    >
                        💡
                    </motion.div>
                </div>
            </div>
        );
    }

    return (
        <div className="w-full max-w-2xl mx-auto">
            <AnimatePresence mode="wait">
                {!idea ? (
                    <motion.div
                        key="empty"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="p-12 text-center rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl flex flex-col items-center gap-4 group"
                    >
                        <div className="p-4 bg-white/5 rounded-2xl group-hover:scale-110 transition-transform duration-500">
                            <span className="text-5xl">🦄</span>
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-white mb-2">Ide unicorn Anda sedang menunggu.</h3>
                            <p className="text-slate-400">Klik tombol di atas untuk menghasilkan kejutan startup.</p>
                        </div>
                    </motion.div>
                ) : (
                    <motion.div
                        key="result"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="relative overflow-hidden p-8 md:p-10 rounded-3xl border border-white/20 bg-white/10 backdrop-blur-2xl shadow-2xl"
                    >
                        {/* Background decorative elements */}
                        <div className="absolute -top-10 -right-10 w-40 h-40 bg-purple-500/10 rounded-full blur-3xl" />
                        <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-blue-500/10 rounded-full blur-3xl" />

                        <div className="relative space-y-8">
                            {/* Header: Name & Score */}
                            <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
                                <div className="space-y-2">
                                    <motion.h2
                                        initial={{ x: -20 }}
                                        animate={{ x: 0 }}
                                        className="text-4xl md:text-5xl font-black text-white tracking-tight"
                                    >
                                        {idea.name}
                                    </motion.h2>
                                    <p className="text-lg font-semibold text-purple-400">
                                        {idea.idea}
                                    </p>
                                </div>
                                <ScoreBadge score={idea.score} category={idea.category} />
                            </div>

                            {/* Pitch */}
                            <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
                                <p className="text-slate-200 text-lg leading-relaxed italic">
                                    &ldquo;{idea.pitch}&rdquo;
                                </p>
                            </div>

                            {/* Investor Comment */}
                            <div className="flex gap-4">
                                <Quote className="w-8 h-8 text-pink-500 shrink-0 opacity-50" />
                                <div className="space-y-1">
                                    <p className="text-sm font-bold text-pink-500 uppercase tracking-widest">Komentar Investor</p>
                                    <p className="text-slate-300 italic">&ldquo;{idea.comment}&rdquo;</p>
                                </div>
                            </div>

                            {/* Actions */}
                            <div className="flex flex-wrap items-center justify-end gap-3 pt-4 pt-6 border-t border-white/10">
                                <CopyButton idea={idea} />
                                <ShareButton idea={idea} />
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
