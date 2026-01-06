
import React, { useEffect, useState, useRef } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Service } from '../types';
import { mockApi } from '../services/mockApi';
import { SERVICES } from '../constants';

const ServiceDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [service, setService] = useState<Service | null>(null);
  const [loading, setLoading] = useState(true);
  const [isVisible, setIsVisible] = useState(false);
  const descriptionRef = useRef<HTMLDivElement>(null);

  // Find index of current service for unique animation
  const serviceIndex = SERVICES.findIndex(s => s.id === id);

  useEffect(() => {
    if (!id) return;
    const fetch = async () => {
      const data = await mockApi.getServiceById(id);
      if (data) setService(data);
      setLoading(false);
    };
    fetch();
  }, [id]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );

    if (descriptionRef.current) {
      observer.observe(descriptionRef.current);
    }

    return () => observer.disconnect();
  }, [loading]);

  if (loading) return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="w-12 h-12 border-4 border-violet-500 border-t-transparent rounded-full animate-spin" />
    </div>
  );

  if (!service) return <div className="text-center py-20 cinzel text-3xl">Service not found in the galaxy.</div>;

  const animationClass = isVisible ? `anim-visible-${serviceIndex}` : '';

  return (
    <div className="min-h-screen">
      {/* Premium Animated Banner */}
      <div className="relative h-[75vh] w-full overflow-hidden">
        <img 
          src={service.imageUrl} 
          className="w-full h-full object-cover animate-scale-out" 
          alt={service.title} 
        />
        {/* Overlays for premium feel */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0612]/40 via-transparent to-[#0a0612]" />
        <div className="absolute inset-0 bg-violet-900/10 mix-blend-overlay" />
        
        {/* Floating Content Banner */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6">
          <div className="space-y-6 max-w-4xl animate-float">
             <div className="inline-block px-4 py-1 rounded-full border border-violet-500/30 bg-violet-500/10 text-violet-400 text-xs tracking-[0.3em] uppercase mb-4 glass">
               Celestial Modality
             </div>
             <h1 className="text-5xl md:text-8xl cinzel text-white animate-glow tracking-tighter leading-none">
               {service.title}
             </h1>
             <p className="text-violet-200/80 tracking-[0.5em] uppercase font-bold text-sm md:text-base">
               Frequency Alignment & Spiritual Awakening
             </p>
          </div>
        </div>

        {/* Decorative elements */}
        <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-[#0a0612] to-transparent" />
      </div>

      <div className="max-w-4xl mx-auto px-6 py-20 space-y-16">
        <div className="flex flex-col md:flex-row items-center justify-center gap-10">
          <Link 
            to={`/book?service=${service.id}`}
            className="px-16 py-5 bg-violet-600 rounded-full text-white font-bold uppercase tracking-widest hover:scale-105 hover:shadow-[0_0_40px_rgba(157,78,221,0.4)] transition-all duration-500 glass border-t border-white/20"
          >
            Initiate Sacred Booking
          </Link>
        </div>

        <div className="prose prose-invert max-w-none text-gray-300 leading-relaxed space-y-12 animate-[fadeIn_1s_ease-out]">
          <div className="text-center" ref={descriptionRef}>
            <p className={`text-2xl md:text-3xl italic font-light text-white/90 leading-snug trigger-anim ${animationClass}`}>
              "{service.description}"
            </p>
          </div>
          
          <div className="h-px bg-gradient-to-r from-transparent via-violet-500/30 to-transparent" />
          
          <div className="space-y-6 text-lg">
            <p className="first-letter:text-5xl first-letter:font-cinzel first-letter:text-violet-500 first-letter:mr-3 first-letter:float-left">
              {service.fullContent}
            </p>
            <p>
              In the sanctuary of Cosmic Whispers, this modality is more than a service—it is a portal. We create a container of pure intention where your energetic blueprint can be recalibrated to its original, divine state. Through the synthesis of ancient wisdom and cosmic frequency, we dissolve the static of the mundane world to reveal the brilliant truth of your soul.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-10 pt-10">
             <div className="glass p-10 rounded-[2.5rem] space-y-6 border-violet-500/10 hover:border-violet-500/30 transition-colors">
                <div className="w-12 h-12 rounded-2xl bg-violet-600/20 flex items-center justify-center text-2xl">✨</div>
                <h4 className="text-white cinzel text-xl tracking-wide">Sacred Outcomes</h4>
                <ul className="text-base space-y-4 text-gray-400">
                  {service.outcomes ? service.outcomes.map((outcome, i) => (
                    <li key={i} className="flex items-start"><span className="text-violet-500 mr-2">✦</span> {outcome}</li>
                  )) : (
                    <>
                       <li className="flex items-start"><span className="text-violet-500 mr-2">✦</span> Restoration of cellular harmony and deep inner peace.</li>
                       <li className="flex items-start"><span className="text-violet-500 mr-2">✦</span> Profound clarity on current karmic cycles and soul paths.</li>
                       <li className="flex items-start"><span className="text-violet-500 mr-2">✦</span> Re-alignment of astral chakras with universal resonance.</li>
                    </>
                  )}
                </ul>
             </div>
             <div className="glass p-10 rounded-[2.5rem] space-y-6 border-violet-500/10 hover:border-violet-500/30 transition-colors">
                <div className="w-12 h-12 rounded-2xl bg-violet-600/20 flex items-center justify-center text-2xl">🔮</div>
                <h4 className="text-white cinzel text-xl tracking-wide">Preparation Ritual</h4>
                <ul className="text-base space-y-4 text-gray-400">
                  {service.requirements ? service.requirements.map((req, i) => (
                     <li key={i} className="flex items-start"><span className="text-violet-500 mr-2">✦</span> {req}</li>
                  )) : (
                    <>
                      <li className="flex items-start"><span className="text-violet-500 mr-2">✦</span> Hydrate with pure, structured water 24 hours prior.</li>
                      <li className="flex items-start"><span className="text-violet-500 mr-2">✦</span> Don comfortable, organic fibers of white or violet hue.</li>
                      <li className="flex items-start"><span className="text-violet-500 mr-2">✦</span> Enter the portal with a singular, heart-centered intention.</li>
                    </>
                  )}
                </ul>
             </div>
          </div>
        </div>

        <div className="pt-20 text-center">
           <button 
             onClick={() => navigate(-1)} 
             className="text-violet-400 hover:text-white transition-colors text-sm uppercase tracking-[0.4em] cinzel bg-transparent border-none cursor-pointer"
           >
             ← Return to Modality Catalog
           </button>
        </div>
      </div>
    </div>
  );
};

export default ServiceDetail;
