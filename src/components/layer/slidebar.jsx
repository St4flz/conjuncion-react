import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { getPropositions, removeProposition, clearPropositions } from '../../services/Propositions';

export default function SlideBar({ onUpdate }) {
    const [isOpen, setIsOpen] = useState(false);
    const [propositions, setPropositions] = useState([]);

    // Sync with service whenever it opens
    useEffect(() => {
        if (isOpen) {
            setPropositions(getPropositions());
        }
    }, [isOpen]);

    const handleDelete = (id) => {
        removeProposition(id);
        setPropositions(getPropositions());
        if (onUpdate) onUpdate();
    };

    const handleClearAll = () => {
        clearPropositions();
        setPropositions([]);
        if (onUpdate) onUpdate();
    };

  return (
    <>
      {/* Backdrop for closing when clicking outside */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[9998]" 
            onClick={() => setIsOpen(false)}
          />
        )}
      </AnimatePresence>

      <div className="fixed top-0 left-0 right-0 z-[10000] flex flex-col items-center pointer-events-none">
        
        {/* Slide Content - Pointer events AUTO to allow interaction inside */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ y: -400, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -400, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="w-full max-w-2xl bg-neutral-950/95 backdrop-blur-2xl border-x border-b border-neon-green/20 rounded-b-2xl shadow-[0_20px_60px_rgba(0,0,0,0.9)] overflow-hidden pointer-events-auto"
            >
              <div className="p-6">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="font-system text-xs uppercase tracking-[0.3em] text-neutral-500">
                    Propositions Stack ({propositions.length})
                  </h3>
                  {propositions.length > 0 && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleClearAll();
                      }}
                      className="text-[10px] uppercase tracking-widest text-neon-red hover:text-white transition-colors cursor-pointer px-2 py-1"
                    >
                      Purge All
                    </button>
                  )}
                </div>

                <div className="max-h-64 overflow-y-auto space-y-3 custom-scrollbar pr-1">
                  {propositions.length === 0 ? (
                    <div className="py-12 text-center text-neutral-800 font-system text-xs uppercase tracking-[0.4em]">
                      Buffer empty
                    </div>
                  ) : (
                    propositions.map((prop) => (
                      <motion.div
                        key={prop.id}
                        initial={{ x: -20, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        className="flex items-center justify-between p-4 bg-neutral-900/40 border border-neutral-800/50 rounded-xl group hover:border-neon-green/30 transition-all duration-300"
                      >
                        <div className="flex items-center gap-4 overflow-hidden">
                          <span className="flex-shrink-0 w-8 h-8 rounded-lg bg-neon-green/5 border border-neon-green/20 flex items-center justify-center font-system text-xs font-bold text-neon-green shadow-[inset_0_0_10px_rgba(0,255,65,0.05)]">
                            {prop.variable}
                          </span>
                          <span className="font-system text-sm text-neutral-400 tracking-wide truncate group-hover:text-neutral-200 transition-colors">
                            {prop.text}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDelete(prop.id);
                          }}
                          className="w-8 h-8 flex items-center justify-center text-neutral-700 hover:text-neon-red hover:bg-neon-red/10 rounded-lg transition-all cursor-pointer"
                          aria-label="Delete entry"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </motion.div>
                    ))
                  )}
                </div>
              </div>
              
              {/* Scanline decoration */}
              <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-neon-green/40 to-transparent shadow-[0_0_15px_var(--color-neon-green)]"></div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Toggle Button - Pointer events AUTO to allow click */}
        <motion.button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          animate={{ 
            y: isOpen ? 0 : 0,
            rotate: isOpen ? 180 : 0,
            backgroundColor: isOpen ? "rgba(10,10,10,0.9)" : "rgba(10,10,10,0.5)"
          }}
          whileHover={{ scale: 1.1, backgroundColor: "rgba(10,10,10,0.9)" }}
          className="mt-2 w-10 h-10 border border-neutral-800 text-neon-green rounded-full flex items-center justify-center shadow-[0_10px_20px_rgba(0,0,0,0.5)] hover:border-neon-green transition-all z-[10001] cursor-pointer pointer-events-auto"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </motion.button>
      </div>
    </>
  );
}
