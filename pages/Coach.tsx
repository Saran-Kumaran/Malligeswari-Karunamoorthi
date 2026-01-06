
import React from 'react';

const Coach: React.FC = () => {
  return (
    <div className="px-6 py-20 max-w-6xl mx-auto space-y-24">
      <header className="text-center space-y-4">
        <h1 className="text-5xl cinzel">Journey of the Life Coach</h1>
        <p className="text-violet-400 tracking-[0.4em] uppercase text-sm">A Life Dedicated to Healing, Wisdom & Transformation</p>
      </header>

      <div className="grid md:grid-cols-3 gap-12 items-start">
        <div className="md:col-span-1 space-y-8">
          <div className="rounded-[3rem] overflow-hidden border-4 border-violet-500/20 shadow-2xl">
            <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=600" alt="Life Coach" className="w-full grayscale hover:grayscale-0 transition-all duration-700" />
          </div>
          <div className="glass p-8 rounded-3xl border-violet-500/30 text-center animate-glow">
            <p className="text-xl cinzel italic text-gray-200">
              “True healing begins when awareness meets intention, and energy is allowed to flow without resistance.”
            </p>
          </div>
        </div>

        <div className="md:col-span-2 space-y-12 text-gray-300 leading-relaxed text-lg">
          <section className="space-y-6">
            <h3 className="text-3xl cinzel text-white">The Formative Years</h3>
            <p>
              Growing up in a home filled with spiritual inquiry, I was drawn to the mysteries of the cosmos from a young age. My journey began with an intensive study of ancient Vedic scriptures, which provided the foundational logic for the energetic work I do today.
            </p>
          </section>

          <section className="space-y-6">
            <h3 className="text-3xl cinzel text-white">The Global Pilgrimage</h3>
            <p>
              To truly understand the human soul, I spent seven years traveling across the spiritual epicenters of our world. From the silent monasteries of the Himalayas to the high-vibration temples of Egypt, I gathered the lost arts of frequency healing and soul-architecture.
            </p>
          </section>

          <section className="space-y-6">
            <h3 className="text-3xl cinzel text-white">Founding Cosmic Whispers</h3>
            <p>
              Cosmic Whispers Healing was born out of a profound realization that modern healing requires a bridge between ancestral wisdom and current scientific paradigms. I now dedicate my life to helping others realize that their personal healing is an essential part of the universe’s expansion.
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
