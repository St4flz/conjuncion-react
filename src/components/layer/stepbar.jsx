import React from 'react';
import { useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function StepBar({ operationStep = 0 }) {
    const location = useLocation();
    const currentPath = location.pathname;

    const steps = [
        { id: 'propositions', label: 'Propositions', path: '/propositions' },
        { id: 'operations', label: 'Operations', path: '/operations', hasBadge: true },
        { id: 'table', label: 'Table', path: '/table' },
    ];

    const isActive = (path) => currentPath === path;

    return (
        <div className="w-full flex items-center justify-center py-6 px-4">
            <div className="flex items-center gap-4 sm:gap-12 relative">
                {/* Background connector line */}
                <div className="absolute top-1/2 left-0 right-0 h-[1px] bg-neutral-800 -translate-y-1/2 z-0"></div>

                {steps.map((step, index) => {
                    const active = isActive(step.path);

                    return (
                        <div key={step.id} className="relative z-10 flex items-center gap-2">
                            <div className="flex items-center gap-2 group cursor-default">
                                {/* Glow dot for active state */}
                                <div className={`w-2 h-2 rounded-full transition-all duration-500 ${active
                                    ? "bg-neon-green shadow-[0_0_8px_var(--color-neon-green)] scale-110"
                                    : "bg-neutral-700"
                                    }`}></div>

                                <span className={`font-system text-xs sm:text-sm uppercase tracking-[0.2em] transition-all duration-300 ${active
                                    ? "text-neon-green text-glow-green"
                                    : "text-neutral-500"
                                    }`}>
                                    {step.label}
                                </span>

                                {step.hasBadge && (
                                    <div className={`flex items-center justify-center w-5 h-5 rounded-full border text-[10px] font-bold transition-all duration-300 ${active
                                        ? "border-neon-green text-neon-green shadow-[0_0_5px_var(--color-neon-green)]"
                                        : "border-neutral-700 text-neutral-600"
                                        }`}>
                                        {operationStep}
                                    </div>
                                )}
                            </div>

                            {/* Animated underline for active step */}
                            {active && (
                                <motion.div
                                    layoutId="stepUnderline"
                                    className="absolute -bottom-2 left-0 right-0 h-[1px] bg-neon-green shadow-[0_0_5px_var(--color-neon-green)]"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ duration: 0.3 }}
                                />
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
