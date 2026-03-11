import React, { useMemo, useEffect } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import StepBar from '../components/layer/stepbar';
import { generarTablaVerdad } from '../services/Operations';
import { clearPropositions } from '../services/Propositions';

export default function Table() {
    const location = useLocation();
    const navigate = useNavigate();
    const expresion = location.state?.expresion;

    // Redirect if no expression found
    useEffect(() => {
        if (!expresion) {
            navigate('/operations');
        }
    }, [expresion, navigate]);

    const tableData = useMemo(() => {
        if (!expresion) return null;
        return generarTablaVerdad(expresion);
    }, [expresion]);

    const handleAgain = () => {
        clearPropositions();
        navigate('/');
    };

    if (!tableData || tableData.error) {
        return null;
    }

    return (
        <div className="min-h-screen relative flex flex-col font-system overflow-hidden">

            {/* Top Section */}
            <header className="pt-12 relative z-10 w-full">
                <StepBar operationStep={tableData.variables.length} />
            </header>

            {/* Main Content */}
            <main className="flex-1 flex flex-col items-center py-12 px-4 relative z-10 max-w-5xl mx-auto w-full">

                {/* Natural Language Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="w-full mb-12 text-center"
                >
                    <span className="text-[10px] uppercase tracking-[0.5em] text-neon-green/60 mb-4 block">
                        Logical Context Interpretation
                    </span>
                    <h1 className="text-2xl sm:text-4xl font-light text-white tracking-wide leading-relaxed first-letter:uppercase">
                        "{tableData.naturalLanguage}"
                    </h1>
                </motion.div>

                {/* Truth Table Container */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.2 }}
                    className="w-full overflow-x-auto rounded-2xl border border-neutral-800 bg-neutral-900/40 backdrop-blur-md shadow-2xl"
                >
                    <table className="w-full border-collapse">
                        <thead>
                            <tr className="border-b border-neutral-800">
                                {tableData.variables.map(v => (
                                    <th key={v} className="p-4 text-sm font-bold text-neon-green tracking-widest uppercase bg-neutral-950/50">
                                        {v}
                                    </th>
                                ))}
                                <th className="p-4 text-sm font-bold text-white tracking-widest uppercase bg-neon-green/10 border-l border-neutral-800">
                                    {tableData.expresion}
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {tableData.filas.map((fila, idx) => (
                                <tr
                                    key={idx}
                                    className="border-b border-neutral-800/50 hover:bg-white/5 transition-colors group"
                                >
                                    {tableData.variables.map(v => (
                                        <td key={v} className="p-4 text-center">
                                            <span className={`text-sm font-mono ${fila.etiquetas[v] === 'V' ? 'text-neon-green' : 'text-neon-red/70'}`}>
                                                {fila.etiquetas[v]}
                                            </span>
                                        </td>
                                    ))}
                                    <td className="p-4 text-center border-l border-neutral-800 bg-white/2 group-hover:bg-neon-green/5">
                                        <span className={`text-lg font-bold font-mono transition-all ${fila.resultadoLabel === 'V'
                                                ? 'text-neon-green text-glow-green'
                                                : 'text-neon-red drop-shadow-[0_0_8px_rgba(255,0,0,0.3)]'
                                            }`}>
                                            {fila.resultadoLabel}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </motion.div>

                {/* Legend/Footer */}
                <div className="mt-8 flex gap-8 text-[10px] uppercase tracking-widest text-neutral-600">
                    <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-neon-green"></div>
                        <span>V = True (Verdadero)</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-neon-red"></div>
                        <span>F = False (Falso)</span>
                    </div>
                </div>
            </main>

            {/* Navigation Buttons */}
            <div className="fixed bottom-10 left-10 right-10 z-20 flex justify-between items-center">
                {/* Back */}
                <button
                    onClick={() => navigate(-1)}
                    className="text-xs sm:text-sm text-neutral-500 flex items-center gap-2 hover:text-white transition-all cursor-pointer group uppercase tracking-[0.2em]"
                >
                    <svg className="w-5 h-5 transition-transform group-hover:-translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                    </svg>
                    <span>Back</span>
                </button>

                {/* Again */}
                <button
                    onClick={handleAgain}
                    className="text-xs sm:text-sm text-neon-green flex items-center gap-2 hover:text-white transition-all cursor-pointer group uppercase tracking-[0.2em]"
                >
                    <span>Again</span>
                    <svg className="w-5 h-5 transition-transform group-hover:rotate-180 duration-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                </button>
            </div>
        </div>
    );
}
