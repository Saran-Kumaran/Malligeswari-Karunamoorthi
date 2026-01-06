
import React from 'react';

const About: React.FC = () => {
  return (
    <div className="px-6 py-20 max-w-5xl mx-auto space-y-24">
      <header className="text-center space-y-6">
        <h1 className="text-5xl cinzel animate-glow">The Cosmic Galaxy</h1>
        <p className="text-violet-400 tracking-[0.3em] uppercase text-sm">Universal Connection</p>
      </header>

      <div className="glass p-12 md:p-20 rounded-[4rem] border-white/10 relative overflow-hidden space-y-12 leading-relaxed text-lg text-gray-300">
        <div className="absolute top-0 right-0 w-64 h-64 bg-violet-500/10 blur-[100px] -z-10" />
        
        <p className="animate-[fadeIn_1s_ease-out]">
          “Humans are deeply connected to the universe, as we are made of the same cosmic elements that form stars and galaxies. Our energy fields resonate with universal vibrations, influencing our thoughts, emotions, and well-being. Cosmic healing taps into these higher frequencies to restore balance, remove blockages, and awaken inner potential.”
        </p>

        <p className="animate-[fadeIn_1s_ease-out_0.5s_forwards] opacity-0">
          “When our chakras align with galactic energies, we experience clarity, intuition, and spiritual expansion. This harmony between human consciousness and cosmic forces helps us live with purpose, peace, and elevated awareness.”
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <img src="https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&q=80&w=800" className="rounded-[3rem] h-[400px] w-full object-cover grayscale hover:grayscale-0 transition-all duration-1000" alt="Galaxy" />
        <img src="https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&q=80&w=800" className="rounded-[3rem] h-[400px] w-full object-cover grayscale hover:grayscale-0 transition-all duration-1000" alt="Stars" />
      </div>
    </div>
  );
};

export default About;
