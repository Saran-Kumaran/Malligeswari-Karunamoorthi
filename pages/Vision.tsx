
import React from 'react';
import { VISION_ITEMS } from '../constants';

const Vision: React.FC = () => {
  return (
    <div className="px-6 py-20 max-w-7xl mx-auto">
      <header className="text-center mb-24 space-y-4">
        <h1 className="text-5xl cinzel">Our Sacred Vision</h1>
        <p className="text-violet-400 tracking-[0.4em] uppercase text-sm">Four Pillars of Cosmic Growth</p>
      </header>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        {VISION_ITEMS.map((item, idx) => (
          <div 
            key={item.id}
            className="glass rounded-[2rem] p-10 text-center space-y-6 hover:translate-y-[-10px] transition-all duration-500 group border-white/5 opacity-0 animate-[fadeIn_0.8s_ease-out_forwards]"
            style={{ animationDelay: `${idx * 0.2}s` }}
          >
            <div className="text-5xl mb-4 group-hover:scale-125 transition-transform duration-500">{item.icon}</div>
            <h3 className="text-2xl cinzel text-white group-hover:text-violet-400 transition-colors">{item.title}</h3>
            <div className="w-12 h-1 bg-violet-500/30 mx-auto rounded-full group-hover:w-20 group-hover:bg-violet-500 transition-all" />
            <p className="text-gray-400 leading-relaxed text-sm">
              {item.content}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-32 glass rounded-[3rem] p-16 flex flex-col md:flex-row items-center gap-12 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-64 h-64 bg-violet-500/10 blur-[100px] -z-10" />
        <div className="md:w-1/2 space-y-6">
          <h2 className="text-4xl cinzel">Join the Awakening</h2>
          <p className="text-gray-400 leading-relaxed">
            Our vision extends beyond individual healing. We are cultivating a global network of conscious beings, dedicated to elevating the collective frequency of Earth.
          </p>
          <ul className="space-y-3 text-gray-300">
            <li className="flex items-center"><span className="text-violet-400 mr-2">✦</span> Bi-weekly spiritual webinars</li>
            <li className="flex items-center"><span className="text-violet-400 mr-2">✦</span> Local community meditation circles</li>
            <li className="flex items-center"><span className="text-violet-400 mr-2">✦</span> Advanced soul-path workshops</li>
          </ul>
        </div>
        <div className="md:w-1/2">
           <img src="https://picsum.photos/seed/vision/800/600" className="rounded-3xl shadow-2xl" alt="Vision" />
        </div>
      </div>
    </div>
  );
};

export default Vision;
