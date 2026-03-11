import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import StepBar from '../components/layer/stepbar';
import SlideBar from '../components/layer/slidebar';
import { validateProposition } from '../validators/Propositions';
import { addProposition, getPropositionsCount } from '../services/Propositions';
import Alert from '../components/ui/alert';

export default function Propositions() {
    const [inputText, setInputText] = useState('');
    const [status, setStatus] = useState('neutral'); // neutral, success (green), error (red)
    const [alertConfig, setAlertConfig] = useState({ isOpen: false, message: '' });
    const [count, setCount] = useState(0);

    // Update count when component mounts or propositions change
    useEffect(() => {
        setCount(getPropositionsCount());
    }, []);

    const handleUpdate = () => {
        setCount(getPropositionsCount());
    };

    const handleAdd = () => {
        // 1. Check max limit (2 propositions)
        if (count >= 3) {
            setAlertConfig({
                isOpen: true,
                message: "Límite alcanzado. Solo se permiten hasta 3 proposiciones para este cálculo."
            });
            return;
        }

        const isValid = validateProposition(inputText);

        if (!isValid) {
            setStatus('error');
            setAlertConfig({
                isOpen: true,
                message: "La proposición no es válida. Asegúrate de que no contenga caracteres especiales, números solos ni conectores lógicos como 'y' u 'o'."
            });
            setTimeout(() => setStatus('neutral'), 2000);
        } else {
            // Add to service
            addProposition(inputText);

            // UI Feedback
            setStatus('success');
            setCount(getPropositionsCount());

            setTimeout(() => {
                setStatus('neutral');
                setInputText('');
            }, 800);
        }
    };

    const handleNextClick = (e) => {
        if (count === 0) {
            e.preventDefault();
            setAlertConfig({
                isOpen: true,
                message: "Debes añadir al menos una proposición antes de continuar."
            });
        }
    };

    return (
        <div className="min-h-165 relative flex flex-col font-system overflow-hidden">
            <SlideBar onUpdate={handleUpdate} />

            {/* Top Section with StepBar */}
            <header className="pt-12 relative z-10 w-full">
                <StepBar operationStep={count} />
            </header>

            {/* Main Content Area */}
            <main className="flex-1 flex flex-col items-center justify-center relative z-10 px-4 mb-24">
                <div className="w-full max-w-2xl flex flex-col items-center gap-12">

                    <div className="relative w-full flex items-center gap-4">
                        {/* Main Centered Input */}
                        <div className="relative group flex-1">
                            <input
                                type="text"
                                value={inputText}
                                onChange={(e) => setInputText(e.target.value)}
                                placeholder="Enter proposition P..."
                                className={`w-full bg-neutral-900/60 backdrop-blur-md px-8 py-6 text-xl sm:text-2xl font-light tracking-wider outline-none border transition-all duration-500 rounded-xl uppercase placeholder:text-neutral-700 ${status === 'success'
                                    ? 'border-neon-green shadow-[0_0_20px_var(--color-neon-green)] text-neon-green'
                                    : status === 'error'
                                        ? 'border-neon-red shadow-[0_0_20px_var(--color-neon-red)] text-neon-red'
                                        : 'border-neutral-800 focus:border-neutral-500 text-neutral-100'
                                    }`}
                            />
                            {/* Bottom decorative line for input */}
                            <div className={`absolute bottom-0 left-12 right-12 h-px transition-colors duration-500 ${status === 'success' ? 'bg-neon-green' : status === 'error' ? 'bg-neon-red' : 'bg-transparent'
                                }`}></div>
                        </div>

                        {/* Add Button (+) */}
                        <motion.button
                            whileHover={{ scale: 1.1, rotate: 90 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={handleAdd}
                            className="w-12 h-12 flex items-center justify-center bg-neutral-900 border border-neutral-700 text-neutral-400 hover:text-neon-green hover:border-neon-green transition-all rounded-full"
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                            </svg>
                        </motion.button>
                    </div>

                    <p className="text-neutral-500 text-xs sm:text-sm tracking-widest uppercase animate-pulse">
                        System ready for logical evaluation...
                    </p>
                </div>
            </main>

            {/* Navigation: Corner right "Next" */}
            <div className="absolute bottom-10 right-10 z-20">
                <Link
                    to="/operations"
                    onClick={handleNextClick}
                    className={`text-xs sm:text-sm flex items-center gap-2 transition-all cursor-pointer hover:translate-x-1 uppercase tracking-[0.2em] group ${count > 0 ? "text-neon-green hover:text-white" : "text-neutral-600 opacity-50"
                        }`}
                >
                    <span>Next</span>
                    <svg className="w-5 h-5 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                </Link>
            </div>

            {/* Decorative terminal detail */}
            <div className="absolute bottom-10 left-10 text-[10px] text-neutral-800 font-system uppercase tracking-[0.3em] pointer-events-none select-none">
                Process.Identifier: PROP_INPUT_01 | Loaded: {count}
            </div>

            {/* Validation Alert Modal */}
            <Alert
                isOpen={alertConfig.isOpen}
                onClose={() => setAlertConfig({ ...alertConfig, isOpen: false })}
                title="Validation Error"
                description={alertConfig.message}
                variant="alert"
                acceptText="Entendido"
            />
        </div>
    );
}
