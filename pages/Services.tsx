
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Service } from '../types';
import { mockApi } from '../services/mockApi';

const Services: React.FC = () => {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      const data = await mockApi.getServices();
      setServices(data);
      setLoading(false);
    };
    fetch();
  }, []);

  if (loading) return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="w-12 h-12 border-4 border-violet-500 border-t-transparent rounded-full animate-spin" />
    </div>
  );

  return (
    <div className="px-6 py-20 max-w-7xl mx-auto">
      <header className="text-center mb-24">
        <h1 className="text-5xl cinzel mb-4">Healing Modalities</h1>
        <p className="text-violet-400 tracking-[0.4em] uppercase text-sm">Divine Tools for Your Journey</p>
      </header>

      <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-12">
        {services.map((service, idx) => (
          <Link 
            key={service.id} 
            to={`/services/${service.id}`}
            className="group relative h-[420px] overflow-hidden rounded-[3rem] glass border-white/5 opacity-0 animate-[fadeIn_0.8s_ease-out_forwards] flex flex-col justify-end"
            style={{ animationDelay: `${idx * 0.1}s` }}
          >
            <img 
              src={service.imageUrl} 
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1.5s] group-hover:scale-110" 
              alt={service.title} 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0612] via-[#0a0612]/70 to-transparent group-hover:from-violet-900/80 transition-colors duration-500" />
            
            <div className="relative p-10 space-y-4 z-10">
              <h3 className="text-3xl cinzel text-white group-hover:text-violet-200 transition-colors shadow-black drop-shadow-lg">{service.title}</h3>
              <p className="text-gray-300 text-sm line-clamp-3 leading-relaxed">
                {service.description}
              </p>
              <div className="flex items-center justify-between pt-2">
                 <span className="px-6 py-2 rounded-full border border-white/30 bg-white/5 backdrop-blur-sm text-white text-xs uppercase tracking-widest group-hover:bg-white group-hover:text-black transition-all">Explore Service</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Services;
