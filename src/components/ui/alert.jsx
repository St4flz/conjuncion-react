import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Button from "./button";

export default function Alert({
    isOpen,
    onClose,
    title = "System Alert",
    description,
    variant = "alert",
    onAccept,
    onReject,
    acceptText = "Accept",
    rejectText = "Reject",
}) {
    // Prevent scrolling when modal is open
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "auto";
        }
        return () => {
            document.body.style.overflow = "auto";
        };
    }, [isOpen]);

    const handleBackdropClick = (e) => {
        // Only close if clicking exactly on the backdrop overlay, not its children
        if (e.target === e.currentTarget) {
            onClose();
        }
    };

    const handleAccept = () => {
        if (onAccept) onAccept();
        else onClose();
    };

    const handleReject = () => {
        if (onReject) onReject();
        else onClose();
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    onClick={handleBackdropClick}
                    className="fixed inset-0 z-50 flex items-center justify-center bg-neutral-950/70 backdrop-blur-md p-4"
                >
                    {/* subtle CRT background interference on the modal background */}
                    <div className="pointer-events-none absolute inset-0 z-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_4px,3px_100%] opacity-20"></div>

                    <motion.div
                        initial={{ scale: 0.95, y: 10, opacity: 0 }}
                        animate={{ scale: 1, y: 0, opacity: 1 }}
                        exit={{ scale: 0.95, y: 10, opacity: 0 }}
                        transition={{ type: "spring", damping: 25, stiffness: 300 }}
                        className="relative z-10 w-full max-w-sm bg-neutral-900 border border-neutral-800 rounded-lg shadow-[0_0_50px_rgba(0,0,0,0.8)] overflow-hidden font-sans"
                    >
                        {/* Top decorative line indicating system status */}
                        <div
                            className={`h-1 w-full ${variant === "confirm"
                                    ? "bg-neon-red/50 shadow-[0_0_10px_var(--color-neon-red)]"
                                    : "bg-neon-green/50 shadow-[0_0_10px_var(--color-neon-green)]"
                                }`}
                        ></div>

                        <div className="p-6">
                            {/* Title */}
                            {title && (
                                <div className="flex items-center gap-3 mb-3">
                                    <span className={`w-2 h-2 rounded-full animate-pulse ${variant === "confirm"
                                            ? "bg-neon-red shadow-[0_0_8px_var(--color-neon-red)]"
                                            : "bg-neon-green shadow-[0_0_8px_var(--color-neon-green)]"
                                        }`}></span>
                                    <h2 className={`text-lg font-system uppercase tracking-wider ${variant === "confirm" ? "text-glow-red text-pure-white" : "text-glow-green text-pure-white"
                                        }`}>
                                        {title}
                                    </h2>
                                </div>
                            )}

                            {/* Description */}
                            {description && (
                                <p className="text-neutral-300 text-sm tracking-wide mb-8 leading-relaxed">
                                    {description}
                                </p>
                            )}

                            {/* Actions */}
                            <div className="flex flex-col sm:flex-row gap-3 justify-end mt-2">
                                {variant === "confirm" && (
                                    <Button
                                        variant="neon-red"
                                        className="w-full sm:w-auto text-xs py-2 px-6"
                                        onClick={handleReject}
                                    >
                                        {rejectText}
                                    </Button>
                                )}
                                <Button
                                    variant="neon-green"
                                    className="w-full sm:w-auto text-xs py-2 px-6"
                                    onClick={handleAccept}
                                >
                                    {acceptText}
                                </Button>
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
