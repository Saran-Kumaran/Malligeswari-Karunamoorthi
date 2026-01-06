
import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { mockApi } from '../services/mockApi';
import { SERVICES } from '../constants';

const TIME_SLOTS = [
  "10:00 AM", "11:00 AM", "12:00 PM", 
  "02:00 PM", "03:00 PM", "04:00 PM", 
  "05:00 PM", "06:00 PM", "07:00 PM"
];

const COUNTRY_CODES = [
  { code: "+91", country: "IN" },
  { code: "+1", country: "US" },
  { code: "+44", country: "UK" },
  { code: "+61", country: "AU" },
  { code: "+971", country: "UAE" },
  { code: "+65", country: "SG" },
  { code: "+60", country: "MY" },
  { code: "+33", country: "FR" },
  { code: "+49", country: "DE" },
];

const Booking: React.FC = () => {
  const [searchParams] = useSearchParams();
  const serviceId = searchParams.get('service') || '';

  const initialFormState = {
    name: '',
    email: '',
    phone: '',
    countryCode: '+91',
    service: serviceId,
    date: '',
    timeSlot: '',
    message: ''
  };

  const [formData, setFormData] = useState(initialFormState);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [bookedSlots, setBookedSlots] = useState<string[]>([]);
  const [loadingSlots, setLoadingSlots] = useState(false);

  // Pre-fill data if user is logged in
  useEffect(() => {
    const userEmail = localStorage.getItem('cw_user_email');
    const userName = localStorage.getItem('cw_user_name');

    if (userEmail) {
      setIsLoggedIn(true);
      setFormData(prev => ({
        ...prev,
        email: userEmail,
        name: userName || prev.name
      }));
    }
    setCheckingAuth(false);
  }, []);

  // Fetch booked slots when date changes
  useEffect(() => {
    if (formData.date) {
      setLoadingSlots(true);
      // Reset time slot if the date changes
      setFormData(prev => ({ ...prev, timeSlot: '' }));
      
      mockApi.getBookedSlots(formData.date)
        .then(slots => {
          setBookedSlots(slots);
          setLoadingSlots(false);
        })
        .catch(() => setLoadingSlots(false));
    } else {
      setBookedSlots([]);
    }
  }, [formData.date]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.timeSlot) {
      alert("Please select a sacred time slot for your alignment.");
      return;
    }

    setLoading(true);
    try {
      await mockApi.createBooking({
        clientName: formData.name,
        clientEmail: formData.email,
        clientPhone: `${formData.countryCode} ${formData.phone}`,
        serviceId: formData.service,
        date: formData.date,
        timeSlot: formData.timeSlot,
        message: formData.message
      });
      setSuccess(true);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    // Only allow numbers
    if (/^\d*$/.test(value)) {
      setFormData({ ...formData, phone: value });
    }
  };

  const resetPortal = () => {
    setSuccess(false);
    // Reset but keep user email if logged in
    const userEmail = localStorage.getItem('cw_user_email');
    const userName = localStorage.getItem('cw_user_name');
    
    setFormData({
        ...initialFormState,
        email: userEmail || '',
        name: userName || ''
    });
    setBookedSlots([]);
  };

  const selectedServiceName = SERVICES.find(s => s.id === formData.service)?.title || 'Healing Session';

  // --- RENDERING STATES ---

  // 1. Loading Auth State
  if (checkingAuth) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-violet-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  // 2. Not Logged In - Restrict Access
  if (!isLoggedIn) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center px-4 md:px-6 relative overflow-hidden">
         {/* Background Effects */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] md:w-[600px] h-[300px] md:h-[600px] bg-violet-600/10 blur-[80px] md:blur-[120px] rounded-full -z-10 animate-pulse" />

        <div className="glass p-10 md:p-16 rounded-[3rem] text-center max-w-xl w-full border border-white/10 shadow-2xl animate-[fadeIn_0.5s_ease-out]">
            <div className="w-20 h-20 bg-violet-600/20 rounded-full flex items-center justify-center mx-auto mb-6 shadow-[0_0_20px_rgba(139,92,246,0.3)]">
                <svg className="w-10 h-10 text-violet-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
            </div>
            <h2 className="text-3xl cinzel text-white mb-4">Portal Locked</h2>
            <p className="text-gray-400 mb-8 leading-relaxed">
                To reserve your sacred moment in the cosmic timeline, you must be recognized by the stars. Please reveal your identity to proceed.
            </p>
            <div className="flex flex-col gap-4">
                <Link to="/login" className="w-full py-4 bg-violet-600 rounded-full text-white font-bold uppercase tracking-widest hover:scale-[1.02] active:scale-95 transition-all shadow-lg shadow-violet-900/30">
                    Enter Cosmic Identity (Login)
                </Link>
                <div className="flex items-center justify-center gap-2 text-sm text-gray-500">
                    <span>First time traveller?</span>
                    <Link to="/signup" className="text-violet-400 hover:text-white transition-colors border-b border-violet-400/30 hover:border-white">Begin Journey (Signup)</Link>
                </div>
            </div>
        </div>
      </div>
    );
  }

  // 3. Success State
  if (success) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center px-4 md:px-6 relative overflow-hidden">
        {/* Decorative background glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] md:w-[600px] h-[300px] md:h-[600px] bg-violet-600/10 blur-[80px] md:blur-[120px] rounded-full -z-10 animate-pulse" />
        
        <div className="glass p-8 md:p-16 rounded-[2rem] md:rounded-[4rem] text-center space-y-6 md:space-y-8 animate-[scaleIn_0.5s_ease-out] w-full max-w-2xl border-2 border-violet-500/30 relative shadow-2xl">
          {/* Dismiss Button */}
          <button 
            onClick={resetPortal}
            className="absolute top-4 right-4 md:top-8 md:right-8 w-10 h-10 md:w-12 md:h-12 rounded-full glass hover:bg-white/10 transition-colors flex items-center justify-center text-gray-400 hover:text-white"
            title="Dismiss Notification"
          >
            <svg className="w-5 h-5 md:w-6 md:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          <div className="w-20 h-20 md:w-24 md:h-24 bg-violet-600 rounded-full flex items-center justify-center mx-auto shadow-[0_0_40px_rgba(157,78,221,0.6)] animate-bounce">
            <svg className="w-10 h-10 md:w-12 md:h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
            </svg>
          </div>

          <div className="space-y-3 md:space-y-4">
            <h2 className="text-2xl md:text-4xl cinzel text-white tracking-widest">Ritual Confirmed</h2>
            <p className="text-violet-300 text-base md:text-lg italic">"Thank you, {formData.name.split(' ')[0]}. Your intention has been cast into the cosmic fabric."</p>
          </div>

          <div className="bg-white/5 border border-white/10 p-6 md:p-8 rounded-[2rem] md:rounded-[2.5rem] space-y-4 md:space-y-6 text-left">
            <h4 className="text-[10px] uppercase tracking-[0.3em] text-gray-500 font-bold border-b border-white/5 pb-4">Alignment Summary</h4>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
              <div className="space-y-1">
                <p className="text-[10px] uppercase tracking-widest text-violet-400 font-bold">Modality</p>
                <p className="text-white cinzel text-sm">{selectedServiceName}</p>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] uppercase tracking-widest text-violet-400 font-bold">Sacred Timing</p>
                <p className="text-white cinzel text-sm">{formData.date} <span className="text-violet-400">@</span> {formData.timeSlot}</p>
              </div>
            </div>

            <div className="pt-2 md:pt-4 space-y-2">
              <p className="text-gray-400 text-xs leading-relaxed">
                A confirmation email has been dispatched to <span className="text-white font-medium">{formData.email}</span>.
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-2 md:pt-4">
            <Link 
              to="/" 
              className="px-8 py-3 md:px-10 md:py-4 rounded-full bg-violet-600 text-white font-bold uppercase tracking-widest transition-all hover:bg-violet-500 hover:scale-105 shadow-lg shadow-violet-900/20 text-sm md:text-base"
            >
              Back to Home
            </Link>
            <button 
              onClick={resetPortal}
              className="px-8 py-3 md:px-10 md:py-4 rounded-full glass text-gray-300 font-bold uppercase tracking-widest transition-all hover:bg-white/10 text-sm md:text-base"
            >
              New Booking
            </button>
          </div>
        </div>

        <style>{`
          @keyframes scaleIn {
            from { opacity: 0; transform: scale(0.9) translateY(20px); }
            to { opacity: 1; transform: scale(1) translateY(0); }
          }
        `}</style>
      </div>
    );
  }

  // 4. Booking Form (Only rendered if Logged In)
  return (
    <div className="max-w-6xl mx-auto px-4 md:px-6 py-12 md:py-20 flex flex-col lg:flex-row gap-10 lg:gap-20">
      <div className="lg:w-1/2 space-y-6 md:space-y-8 animate-[fadeIn_1s_ease-out]">
        <h1 className="text-4xl md:text-6xl cinzel">Reserve Your <span className="text-violet-500">Healing</span></h1>
        <p className="text-gray-400 text-lg md:text-xl leading-relaxed">
          The alignment begins the moment you decide to heal. Secure your place in the flow and let the universe orchestrate your transformation.
        </p>
        <div className="space-y-6 hidden md:block">
          <div className="p-8 glass rounded-[2.5rem] border-violet-500/10 space-y-4">
            <h4 className="text-white font-bold flex items-center gap-3">
              <span className="w-8 h-8 rounded-full bg-violet-600/20 flex items-center justify-center text-violet-400 text-sm">✦</span>
              Sacred Communication
            </h4>
            <p className="text-sm text-gray-500 leading-relaxed">
              Upon submission, our Celestial Scribe will immediately notify the practitioners. You will receive an automated astral transmission to your provided email address.
            </p>
          </div>
          <div className="flex items-center gap-4 text-gray-500 text-xs uppercase tracking-widest px-4">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            Portals currently open for alignment
          </div>
        </div>
      </div>

      <div className="lg:w-1/2 glass p-6 md:p-10 rounded-3xl md:rounded-[3.5rem] border border-white/10 shadow-2xl animate-[fadeIn_1.2s_ease-out]">
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          <div className="space-y-2 col-span-2 md:col-span-2">
            <label className="text-[10px] uppercase tracking-widest text-gray-500 font-bold ml-2">Full Name</label>
            <input required type="text" className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-3 md:px-6 md:py-4 text-white focus:border-violet-500 focus:bg-white/10 outline-none transition-all placeholder:text-gray-500" placeholder="e.g. Seraphina Star" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
          </div>
          
          <div className="space-y-2 col-span-2 md:col-span-2">
            <label className="text-[10px] uppercase tracking-widest text-gray-500 font-bold ml-2">Email Address</label>
            <input 
                required 
                type="email" 
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-3 md:px-6 md:py-4 text-white focus:border-violet-500 focus:bg-white/10 outline-none transition-all placeholder:text-gray-500 opacity-70 cursor-not-allowed"
                placeholder="oracle@galaxy.com" 
                value={formData.email} 
                readOnly
            />
            <span className="text-[10px] text-violet-400 ml-2">Locked to your Cosmic ID</span>
          </div>

          <div className="space-y-2 col-span-2 md:col-span-2">
            <label className="text-[10px] uppercase tracking-widest text-gray-500 font-bold ml-2">Phone Number</label>
            <div className="flex gap-3">
              <div className="relative w-32 md:w-36 flex-shrink-0">
                <select 
                  className="w-full h-full bg-white/5 border border-white/10 rounded-2xl px-3 py-3 md:px-4 md:py-4 text-white focus:border-violet-500 focus:bg-white/10 outline-none transition-all appearance-none cursor-pointer"
                  value={formData.countryCode}
                  onChange={(e) => setFormData({...formData, countryCode: e.target.value})}
                >
                  {COUNTRY_CODES.map((c) => (
                    <option key={c.code} value={c.code} className="bg-[#0a0612] text-gray-300">
                      {c.code} ({c.country})
                    </option>
                  ))}
                </select>
                <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500">
                  <svg className="w-3 h-3 md:w-4 md:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                </div>
              </div>
              <input 
                required 
                type="tel" 
                className="flex-1 bg-white/5 border border-white/10 rounded-2xl px-5 py-3 md:px-6 md:py-4 text-white focus:border-violet-500 focus:bg-white/10 outline-none transition-all placeholder:text-gray-500" 
                placeholder="98765 43210" 
                value={formData.phone} 
                onChange={handlePhoneChange}
              />
            </div>
          </div>

          <div className="space-y-2 col-span-2">
            <label className="text-[10px] uppercase tracking-widest text-gray-500 font-bold ml-2">Select Modality</label>
            <select required className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-3 md:px-6 md:py-4 text-white focus:border-violet-500 focus:bg-white/10 outline-none transition-all cursor-pointer" value={formData.service} onChange={e => setFormData({...formData, service: e.target.value})}>
              <option value="" disabled className="bg-[#0a0612]">Choose a service</option>
              {SERVICES.map(s => <option key={s.id} value={s.id} className="bg-[#0a0612]">{s.title}</option>)}
            </select>
          </div>
          
          <div className="space-y-2 col-span-2">
            <label className="text-[10px] uppercase tracking-widest text-gray-500 font-bold ml-2">Preferred Date</label>
            <input 
              required 
              type="date" 
              className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-3 md:px-6 md:py-4 text-white focus:border-violet-500 focus:bg-white/10 outline-none transition-all [color-scheme:dark]" 
              value={formData.date} 
              onChange={e => setFormData({...formData, date: e.target.value})} 
            />
          </div>

          <div className="space-y-2 col-span-2">
            <label className="text-[10px] uppercase tracking-widest text-gray-500 font-bold ml-2">
              Select Time Slot {formData.date && loadingSlots && <span className="ml-2 lowercase font-normal italic opacity-60">checking celestial alignment...</span>}
            </label>
            <div className="grid grid-cols-3 gap-2">
              {TIME_SLOTS.map((slot) => {
                const isBooked = bookedSlots.includes(slot);
                const isSelected = formData.timeSlot === slot;
                
                return (
                  <button
                    key={slot}
                    type="button"
                    disabled={isBooked || !formData.date}
                    onClick={() => setFormData({...formData, timeSlot: slot})}
                    className={`
                      py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-all border
                      ${isBooked 
                        ? 'bg-red-500/10 border-red-500/20 text-gray-500 cursor-not-allowed decoration-slice' 
                        : isSelected
                          ? 'bg-violet-600 border-violet-500 text-white shadow-[0_0_15px_rgba(139,92,246,0.5)]'
                          : 'bg-white/5 border-white/10 text-gray-300 hover:bg-white/10 hover:border-violet-500/50'
                      }
                      ${!formData.date ? 'opacity-50 cursor-not-allowed' : ''}
                    `}
                  >
                    {isBooked ? 'Filled' : slot}
                  </button>
                );
              })}
            </div>
            {!formData.date && <p className="text-[10px] text-gray-500 ml-2 italic">Select a date to reveal time portals.</p>}
          </div>

          <div className="space-y-2 col-span-2">
            <label className="text-[10px] uppercase tracking-widest text-gray-500 font-bold ml-2">Additional Message</label>
            <textarea rows={4} className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-3 md:px-6 md:py-4 text-white focus:border-violet-500 focus:bg-white/10 outline-none transition-all placeholder:text-gray-500" placeholder="Whisper your intentions to us..." value={formData.message} onChange={e => setFormData({...formData, message: e.target.value})}></textarea>
          </div>
          <button 
            disabled={loading} 
            className="col-span-2 py-4 md:py-5 bg-violet-600 rounded-full text-white font-bold uppercase tracking-widest hover:scale-[1.02] active:scale-95 transition-all shadow-xl shadow-violet-900/30 flex items-center justify-center gap-3 text-sm md:text-base mt-2"
          >
            {loading ? (
              <>
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                <span>Transmitting...</span>
              </>
            ) : (
              'Confirm Session Alignment'
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Booking;
