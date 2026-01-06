
import React, { useEffect, useRef } from 'react';

const StarBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;

    interface Star {
      x: number;
      y: number;
      size: number;
      opacity: number;
      blinkSpeed: number;
    }

    let stars: Star[] = [];

    const initStars = () => {
      stars = [];
      const starCount = 800; // Reduced count as we have the image now
      
      for (let i = 0; i < starCount; i++) {
        stars.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          size: Math.random() * 2,
          opacity: Math.random(),
          blinkSpeed: 0.002 + Math.random() * 0.008
        });
      }
    };

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initStars();
    };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height); // Clear to see the image behind

      stars.forEach(star => {
        // Twinkle effect
        star.opacity += star.blinkSpeed;
        if (star.opacity > 1 || star.opacity < 0.2) {
            star.blinkSpeed = -star.blinkSpeed;
        }

        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${star.opacity})`;
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(draw);
    };

    window.addEventListener('resize', resize);
    resize();
    draw();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <>
      <div className="fixed inset-0 bg-[#0a0612] -z-20" />
      
      {/* Rotating Galaxy Image */}
      <div className="fixed inset-0 overflow-hidden -z-15 pointer-events-none">
         <img 
           src="https://images.unsplash.com/photo-1543722530-d2c3201371e7?q=80&w=2074&auto=format&fit=crop" 
           alt="Milky Way Galaxy"
           className="absolute top-1/2 left-1/2 w-[200vmax] max-w-none h-[200vmax] object-cover opacity-40 animate-spin-slow mix-blend-screen"
         />
      </div>

      {/* Twinkling Stars Canvas */}
      <canvas 
        ref={canvasRef} 
        className="fixed inset-0 -z-10 pointer-events-none"
      />
    </>
  );
};

export default StarBackground;
