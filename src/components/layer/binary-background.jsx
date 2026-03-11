import React, { useEffect, useRef } from 'react';

export default function BinaryBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const characters = '01';
    const fontSize = 16;
    let drops = [];

    // Initialize drops array
    const initDrops = () => {
      const columns = Math.floor(window.innerWidth / fontSize);
      drops = Array(columns).fill(1).map(() => Math.floor(Math.random() * -100)); // Randomize initial vertical position
    };
    initDrops();

    const draw = () => {
      // Re-initialize if resized
      const currentColumns = Math.floor(canvas.width / fontSize);
      if (drops.length !== currentColumns) {
        initDrops();
      }

      // Semi-transparent background for fading trails
      ctx.fillStyle = 'rgba(10, 10, 10, 0.08)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = '#00ff41'; // Neon green
      ctx.font = `${fontSize}px "JetBrains Mono", monospace`;

      for (let i = 0; i < drops.length; i++) {
        // Draw only if it's on screen
        if (drops[i] * fontSize >= 0) {
          const text = characters.charAt(Math.floor(Math.random() * characters.length));
          
          // Add a subtle glow
          ctx.shadowBlur = 5;
          ctx.shadowColor = '#00ff41';
          
          ctx.fillText(text, i * fontSize, drops[i] * fontSize);
          
          // Reset shadow for performance
          ctx.shadowBlur = 0;
        }

        // Randomly reset the drop once it passes the bottom
        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }

        drops[i]++;
      }
    };

    const intervalId = setInterval(draw, 50);

    return () => {
      clearInterval(intervalId);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full -z-10 pointer-events-none opacity-30 mix-blend-screen"
    />
  );
}
