import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import StepBar from '../components/layer/stepbar';
import SlideBar from '../components/layer/slidebar';
import { getPropositions, getPropositionsCount } from '../services/Propositions';
import { generarTablaVerdad } from '../services/Operations';
import { validarExpresion } from '../validators/Operations';
import Alert from '../components/ui/alert';

export default function Operations() {
    const navigate = useNavigate();
    const [operation, setOperation] = useState('');
    const [propositions, setPropositions] = useState([]);
    const [count, setCount] = useState(0);
    const [alertConfig, setAlertConfig] = useState({ isOpen: false, message: '', title: '' });

    useEffect(() => {
        const props = getPropositions();
        setPropositions(props);
        setCount(props.length);

        // If no propositions, go back (safety)
        if (props.length === 0) {
            navigate('/propositions');
        }
    }, [navigate]);

    const handleUpdateProgress = () => {
        const props = getPropositions();
        setPropositions(props);
        setCount(props.length);
        if (props.length === 0) navigate('/propositions');
    };

    const addSymbol = (symbol) => {
        setOperation(prev => prev + symbol);
    };

    const clearLast = () => {
        setOperation(prev => prev.slice(0, -1));
    };

    const clearAll = () => {
        setOperation('');
    };

    const handleNext = () => {
        const validation = validarExpresion(operation);

        if (!validation.valido) {
            setAlertConfig({
                isOpen: true,
                title: "Invalid Expression",
                message: validation.mensaje
            });
            return;
        }

        // Generate the truth table to ensure it's solvable
        const tabla = generarTablaVerdad(operation);
        
        if (tabla.error) {
            setAlertConfig({
                isOpen: true,
                title: "Processing Error",
                message: tabla.error
            });
            return;
        }

        // In a real scenario, we might store this in a context or state manager.
        // For now, we proceed to the table page which will use the service.
        navigate('/table', { state: { expresion: operation } });
    };

    return (
        <div className="min-h-screen relative flex flex-col font-system overflow-hidden">
            <SlideBar onUpdate={handleUpdateProgress} />

            {/* Top Section */}
            <header className="pt-12 relative z-10 w-full">
                <StepBar operationStep={count} />
            </header>

            {/* Main Content */}
            <main className="flex-1 flex flex-col items-center justify-center relative z-10 px-4 mb-32">
                <div className="w-full max-w-2xl flex flex-col items-center gap-8">

                    {/* Operation Display (Read Only) */}
                    <div className="w-full relative group">
                        <div className={`w-full bg-neutral-900/60 backdrop-blur-md px-8 py-8 text-3xl sm:text-4xl font-light tracking-[0.3em] border border-neutral-800 rounded-2xl text-center min-h-[100px] flex items-center justify-center transition-all duration-300 ${operation ? 'text-neon-green text-glow-green border-neon-green/30' : 'text-neutral-700'
                            }`}>
                            {operation || "BUILD EXPRESSION"}
                        </div>
                        {/* Cursor blink effect */}
                        <motion.div
                            animate={{ opacity: [0, 1, 0] }}
                            transition={{ duration: 0.8, repeat: Infinity }}
                            className="absolute right-10 top-1/2 -translate-y-1/2 w-[2px] h-8 bg-neon-green shadow-[0_0_8px_var(--color-neon-green)]"
                        ></motion.div>
                    </div>

                    {/* Logic Keypad */}
                    <div className="grid grid-cols-3 sm:grid-cols-4 gap-4 w-full">
                        {/* Variables P, Q, R... */}
                        {propositions.map((prop) => {
                            const isUsed = operation.includes(prop.variable);
                            return (
                                <button
                                    key={prop.id}
                                    disabled={isUsed}
                                    onClick={() => addSymbol(prop.variable)}
                                    className={`h-16 border rounded-xl font-bold text-xl transition-all uppercase tracking-widest ${
                                        isUsed 
                                        ? 'bg-neutral-950 border-neutral-900 text-neutral-800 cursor-not-allowed opacity-40' 
                                        : 'bg-neutral-900 border-neutral-800 text-neutral-300 hover:border-neon-green hover:text-neon-green hover:shadow-[0_0_15px_rgba(0,255,65,0.2)] cursor-pointer'
                                    }`}
                                >
                                    {prop.variable}
                                </button>
                            );
                        })}

                        {/* Special Symbols */}
                        <button
                            onClick={() => addSymbol('∧')}
                            className="h-16 bg-neutral-900 border border-neutral-800 rounded-xl font-bold text-2xl text-neon-green hover:bg-neon-green/10 transition-all cursor-pointer"
                        >
                            ∧
                        </button>
                        <button
                            onClick={() => addSymbol('(')}
                            className="h-16 bg-neutral-900 border border-neutral-800 rounded-xl font-bold text-xl text-neutral-400 hover:text-white transition-all cursor-pointer"
                        >
                            (
                        </button>
                        <button
                            onClick={() => addSymbol(')')}
                            className="h-16 bg-neutral-900 border border-neutral-800 rounded-xl font-bold text-xl text-neutral-400 hover:text-white transition-all cursor-pointer"
                        >
                            )
                        </button>

                        {/* Control Buttons */}
                        <button
                            onClick={clearLast}
                            className="h-16 bg-neutral-900 border border-neutral-800 rounded-xl font-system text-xs uppercase tracking-widest text-neutral-500 hover:text-neon-red transition-all cursor-pointer"
                        >
                            DEL
                        </button>
                        <button
                            onClick={clearAll}
                            className="h-16 bg-neutral-900 border border-neutral-800 rounded-xl font-system text-xs uppercase tracking-widest text-neon-red/60 hover:text-neon-red transition-all cursor-pointer"
                        >
                            CLEAR
                        </button>
                    </div>

                    <p className="text-[10px] text-neutral-600 uppercase tracking-[0.4em] animate-pulse mt-4">
                        Logical String Constructor Active
                    </p>
                </div>
            </main>

            {/* Navigation Buttons */}
            <div className="fixed bottom-10 left-10 right-10 z-20 flex justify-between items-center pointer-events-none">
                {/* Back */}
                <Link
                    to="/propositions"
                    className="text-xs sm:text-sm text-neutral-500 flex items-center gap-2 hover:text-white transition-all cursor-pointer -hover:translate-x-1 uppercase tracking-[0.2em] pointer-events-auto group"
                >
                    <svg className="w-5 h-5 transition-transform group-hover:-translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                    </svg>
                    <span>Back</span>
                </Link>

                {/* Next */}
                <button
                    onClick={handleNext}
                    className="text-xs sm:text-sm text-neon-green flex items-center gap-2 hover:text-white transition-all cursor-pointer hover:translate-x-1 uppercase tracking-[0.2em] group pointer-events-auto"
                >
                    <span>Analyze</span>
                    <svg className="w-5 h-5 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                </button>
            </div>

            {/* Alerts */}
            <Alert
                isOpen={alertConfig.isOpen}
                onClose={() => setAlertConfig({ ...alertConfig, isOpen: false })}
                title={alertConfig.title}
                description={alertConfig.message}
            />
        </div>
    );
}
