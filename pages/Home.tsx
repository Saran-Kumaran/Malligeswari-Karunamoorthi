import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getCosmicInsight } from '../services/gemini';
import { SERVICES } from '../constants';

const Home: React.FC = () => {
  const [insight, setInsight] = useState<string>('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchInsight = async () => {
      const res = await getCosmicInsight();
      setInsight(res);
      setLoading(false);
    };
    fetchInsight();
  }, []);

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[100vh] flex flex-col items-center justify-center px-6 text-center">
        <div className="max-w-4xl space-y-10 animate-[fadeIn_1.5s_ease-out]">

          {/* Title */}
          <h1 className="text-5xl md:text-8xl font-bold cinzel tracking-tighter text-white animate-glow animate-breathe">
            AJABAI <span className="text-violet-500">ANTHAKARANA</span>
          </h1>

          {/* Subtitle */}
          <div className="text-sm md:text-base tracking-[0.4em] text-violet-400 uppercase">
            HEAL | ALIGN | AWAKE | TRANSFORM
          </div>

          {/* Description – ALIGNMENT FIXED */}
          <p
            className="
              text-lg md:text-xl
              text-gray-300
              font-light
              leading-[1.9]
              max-w-2xl
              mx-auto
              text-justify
          
            "
          >
            “Welcome to a journey of cosmic transformation and inner awakening.
            Here, ancient wisdom meets modern healing to restore balance in mind,
            body, and energy. Through divine guidance and holistic practices, we
            help you reconnect with your true purpose. Every modality is designed
            to uplift your spirit and realign your path with universal energies.
            Let this presentation open the doors to healing, harmony, and higher
            consciousness.”
          </p>

          {/* CTA */}
          <div className="flex items-center justify-center pt-6">
            <Link
              to="/book"
              className="px-12 py-5 rounded-full bg-violet-600 text-white font-bold tracking-widest uppercase hover:scale-110 hover:shadow-[0_0_30px_rgba(157,78,221,0.6)] transition-all duration-500"
            >
              Book a Session Now
            </Link>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-50">
          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 px-6 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="text-center">
            <h2 className="text-4xl cinzel text-white mb-4">
              Our Cosmic Modalities
            </h2>
            <div className="w-24 h-1 bg-violet-500 mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SERVICES.map((service) => (
              <Link
                key={service.id}
                to={`/services/${service.id}`}
                className="glass p-8 rounded-[2rem] text-center hover:bg-violet-600 transition-all duration-500 group border-white/5"
              >
                <h3 className="text-lg cinzel text-white group-hover:scale-105 transition-transform tracking-wider">
                  {service.title}
                </h3>
                <div className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity text-xs text-violet-200">
                  View Full Page
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Gemini Insight */}
      <section className="py-24 px-6 relative">
        <div className="max-w-4xl mx-auto text-center glass rounded-[3rem] p-16 relative overflow-hidden group">
          <div className="absolute inset-0 bg-violet-600/5 group-hover:bg-violet-600/10 transition-colors duration-700" />
          <h2 className="text-sm uppercase tracking-[0.4em] text-violet-400 mb-8">
            Celestial Insight
          </h2>
          <p className="text-2xl md:text-4xl cinzel italic text-gray-100 relative z-10 leading-relaxed min-h-[4rem]">
            {loading
              ? 'Consulting the Akashic Records...'
              : `“${insight}”`}
          </p>
        </div>
      </section>
    </div>
  );
};

export default Home;
