import React from 'react';

export default function Button({ 
  children, 
  variant = 'neon-green',
  className = '', 
  ...props 
}) {
  const baseClasses = "font-system uppercase tracking-wider transition-all duration-300 cursor-pointer text-center";

  if (variant === 'circular') {
    return (
      <button 
        className={`relative flex items-center justify-center w-36 h-36 rounded-full group outline-none ${baseClasses} ${className}`}
        {...props}
      >
        {/* Outer circle (a trozos / dashed) */}
        <div className="absolute inset-0 w-full h-full text-neon-green transition-transform duration-700 ease-[cubic-bezier(0.4,0,0.2,1)] group-hover:rotate-180 drop-shadow-[0_0_6px_var(--color-neon-green)]">
          <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible">
            <circle 
              cx="50" cy="50" r="48" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="1.5" 
              strokeDasharray="12 8 20 5 8 10 35 15" 
              strokeLinecap="square"
            />
          </svg>
        </div>

        {/* Inner circle (completo + marcas para visualizar el giro) */}
        <div className="absolute top-3 left-3 w-[calc(100%-24px)] h-[calc(100%-24px)] text-pure-white transition-transform duration-[850ms] ease-[cubic-bezier(0.4,0,0.2,1)] group-hover:-rotate-[135deg] drop-shadow-[0_0_4px_var(--color-pure-white)] opacity-80 group-hover:opacity-100">
          <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible">
            <circle 
              cx="50" cy="50" r="48" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="1" 
            />
            {/* Puntos de rotación (nodos internos) */}
            <circle cx="50" cy="2" r="2.5" fill="currentColor" />
            <circle cx="50" cy="98" r="2.5" fill="currentColor" />
            <circle cx="2" cy="50" r="1.5" fill="currentColor" />
            <circle cx="98" cy="50" r="1.5" fill="currentColor" />
          </svg>
        </div>

        {/* Core glow effect */}
        <div className="absolute inset-6 bg-pure-white/5 rounded-full transition-colors duration-500 blur-md group-hover:bg-neon-green/15"></div>

        {/* Text */}
        <span className="relative z-10 text-pure-white text-xs font-bold tracking-[0.2em] transition-all duration-300 group-hover:text-glow-green group-hover:scale-105 drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] mt-1">
          {children}
        </span>
      </button>
    );
  }

  const variants = {
    'neon-green': "px-8 py-3 bg-neutral-950/80 backdrop-blur-sm border border-neon-green text-neon-green hover:bg-neon-green/20 shadow-[0_0_10px_var(--color-neon-green)]",
    'neon-red': "px-8 py-3 bg-neutral-950/80 backdrop-blur-sm border border-neon-red text-neon-red hover:bg-neon-red/20 shadow-[0_0_10px_var(--color-neon-red)]",
    'default': "px-8 py-3 bg-neutral-800 text-pure-white hover:bg-neutral-700 border border-neutral-700"
  };

  return (
    <button className={`${baseClasses} ${variants[variant] || variants['default']} ${className}`} {...props}>
      {children}
    </button>
  );
}
