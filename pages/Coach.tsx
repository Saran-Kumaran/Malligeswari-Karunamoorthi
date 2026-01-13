
import React from 'react';

const Coach: React.FC = () => {
  return (
    <div className="px-6 py-20 max-w-6xl mx-auto space-y-24">
      <header className="text-center   space-y-4">
        <h1 className="text-5xl cinzel">Journey of the Life Coach</h1>
        <p className="text-violet-400 tracking-[0.4em] uppercase text-sm">A Life Dedicated to Healing, Wisdom & Transformation</p>
      </header>

      <div className="grid md:grid-cols-3 gap-12 items-start">
        <div className="md:col-span-1 space-y-8">
          <div className="rounded-[3rem] overflow-hidden border-4 border-violet-500/20 shadow-2xl">
            <img src='/image/logo.png' alt="Life Coach" className="w-full grayscale hover:grayscale-0 transition-all duration-700" />
          </div>
          <div className="glass p-12 rounded-3xl border border-violet-500/30 text-center animate-glow space-y-4">
          <p className="text-xl cinzel italic text-gray-200">
           “TAMIL LIFE COACH & HEALING”
           </p>

          <p className="text-xl tracking-widest text-violet-300">
          (22+ YEARS OF EXPERIENCE)
          </p>

           <p className="text-xl cinzel text-gray-100">
           Mrs. Malligeswari Karunamoorthi
          </p>
        </div>
      </div>

        
        <div className="md:col-span-2 space-y-12 text-gray-300 leading-relaxed text-lg">
          <section className="space-y-6">
            <h3 className="text-3xl cinzel text-white">The Formative Years</h3>
            <p classname="text-left md:text-justify hyphens-auto">
            For over twenty-two years, I have guided individuals as a life coach, supporting them to discover clarity, purpose, and empowerment. In the past year, my journey has expanded into healing, where I learned that true transformation arises not from effort, but from awareness, trust, and gentle alignment.  
            Today, I hold space for individuals to listen, witness, and reconnect with their inner truth. I believe that healing is a process of remembering who we are beneath fear, noise, and life’s distractions. This path continues, guided by gratitude, humility, and the infinite wisdom that flows through us all.
            </p>
          </section>

          <section className="space-y-6 bg-white/5 p-8 rounded-3xl">
            <h3 className="text-2xl cinzel text-violet-400">Philosophy of Practice</h3>
            <p>
              My approach is holistic, compassionate, and evidence-based. We don't just clear energy; we build a life structure that sustains your new, elevated frequency long after our session concludes.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Coach;
