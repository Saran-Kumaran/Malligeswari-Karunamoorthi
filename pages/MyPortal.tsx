
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { mockApi } from '../services/mockApi';
import { Booking, Message } from '../types';
import { SERVICES } from '../constants';

const MyPortal: React.FC = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'bookings' | 'messages'>('bookings');
  
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  
  const [loading, setLoading] = useState(true);
  const [userName, setUserName] = useState('');

  useEffect(() => {
    const email = localStorage.getItem('cw_user_email');
    const name = localStorage.getItem('cw_user_name');
    const role = localStorage.getItem('cw_user_role');

    if (!email) {
      navigate('/login');
      return;
    }

    if (role === 'admin') {
      navigate('/admin');
      return;
    }

    setUserName(name || 'Cosmic Traveler');
    fetchUserData(email);
  }, [navigate]);

  const fetchUserData = async (email: string) => {
    setLoading(true);
    try {
      const [bookingData, messageData] = await Promise.all([
        mockApi.getUserBookings(email),
        mockApi.getUserMessages(email)
      ]);
      setBookings(bookingData.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()));
      setMessages(messageData.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()));
    } catch (error) {
      console.error("Failed to fetch history:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSatisfaction = async (id: string, satisfaction: 'satisfied' | 'unsatisfied') => {
    try {
      await mockApi.updateMessageSatisfaction(id, satisfaction);
      setMessages(prev => prev.map(m => m.id === id ? { ...m, satisfaction } : m));
    } catch (error) {
      console.error("Failed to update satisfaction", error);
    }
  };

  const getServiceName = (id: string) => SERVICES.find(s => s.id === id)?.title || 'Unknown Service';
  const getServiceImage = (id: string) => SERVICES.find(s => s.id === id)?.imageUrl || 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&q=80&w=400';

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-violet-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="px-6 py-20 max-w-6xl mx-auto space-y-12 min-h-screen">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 animate-[fadeIn_0.8s_ease-out]">
        <div className="space-y-2">
          <h1 className="text-4xl md:text-5xl cinzel text-white">My Portal</h1>
          <p className="text-violet-400 tracking-widest uppercase text-xs md:text-sm">
            Welcome back, {userName}
          </p>
        </div>
        
        <div className="flex flex-wrap items-center gap-4">
          <div className="glass p-1 rounded-2xl flex border border-white/10">
            <button 
              onClick={() => setActiveTab('bookings')}
              className={`px-6 py-2 rounded-xl text-sm font-bold uppercase tracking-wider transition-all ${activeTab === 'bookings' ? 'bg-violet-600 text-white shadow-lg' : 'text-gray-400 hover:text-white'}`}
            >
              Alignments
            </button>
            <button 
              onClick={() => setActiveTab('messages')}
              className={`px-6 py-2 rounded-xl text-sm font-bold uppercase tracking-wider transition-all ${activeTab === 'messages' ? 'bg-violet-600 text-white shadow-lg' : 'text-gray-400 hover:text-white'}`}
            >
              Inquiries
            </button>
          </div>
          <div className="glass px-6 py-3 rounded-2xl flex items-center space-x-3 border border-white/10">
            <div className="w-3 h-3 bg-violet-500 rounded-full animate-pulse" />
            <span className="text-sm font-semibold text-gray-200">Personal Sacred Space</span>
          </div>
        </div>
      </header>

      {/* --- BOOKINGS TAB --- */}
      {activeTab === 'bookings' && (
        <div className="space-y-8 animate-[fadeIn_0.5s_ease-out]">
          {bookings.length === 0 ? (
            <div className="glass rounded-[3rem] p-16 text-center border-white/5">
              <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-4xl">🌌</span>
              </div>
              <h3 className="text-2xl cinzel text-white mb-4">No Alignments Yet</h3>
              <p className="text-gray-400 mb-8 max-w-lg mx-auto leading-relaxed">
                Your cosmic timeline is currently clear. Begin your journey of transformation by booking a session with our healers.
              </p>
              <button 
                onClick={() => navigate('/services')}
                className="px-8 py-3 bg-violet-600 rounded-full text-white font-bold uppercase tracking-widest hover:scale-105 transition-all shadow-lg shadow-violet-900/20"
              >
                Explore Services
              </button>
            </div>
          ) : (
            <div className="grid gap-6">
              {bookings.map((booking, idx) => (
                <div 
                  key={booking.id}
                  className="glass rounded-3xl p-6 md:p-8 border border-white/5 hover:border-violet-500/30 transition-all group relative overflow-hidden flex flex-col md:flex-row gap-6 md:gap-8 items-start md:items-center"
                  style={{ animationDelay: `${idx * 0.1}s` }}
                >
                  <div className="absolute top-0 right-0 w-64 h-64 bg-violet-600/5 blur-[80px] -z-10 group-hover:bg-violet-600/10 transition-colors" />
                  <div className="w-full md:w-32 h-32 rounded-2xl overflow-hidden flex-shrink-0 border border-white/10">
                    <img src={getServiceImage(booking.serviceId)} alt={getServiceName(booking.serviceId)} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  </div>
                  <div className="flex-grow space-y-3">
                    <div className="flex flex-wrap items-center gap-3">
                      <h3 className="text-xl cinzel text-white">{getServiceName(booking.serviceId)}</h3>
                      <span className={`px-3 py-1 rounded-full text-[10px] uppercase tracking-widest font-bold border ${booking.status === 'confirmed' ? 'bg-green-500/10 text-green-400 border-green-500/20' : booking.status === 'pending' ? 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20' : 'bg-red-500/10 text-red-400 border-red-500/20'}`}>
                        {booking.status}
                      </span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-gray-400">
                      <div className="flex items-center gap-2">
                        <svg className="w-4 h-4 text-violet-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                        {booking.date}
                      </div>
                      <div className="flex items-center gap-2">
                        <svg className="w-4 h-4 text-violet-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                        {booking.timeSlot}
                      </div>
                    </div>
                    {booking.message && <div className="bg-white/5 rounded-xl p-4 text-xs text-gray-400 italic mt-2 border border-white/5">"Your Intent: {booking.message}"</div>}
                  </div>
                  <div className="w-full md:w-auto flex flex-col items-end gap-2 text-right">
                     <div className="text-[10px] uppercase text-gray-600 font-mono tracking-widest">Ref: {booking.id.slice(0, 8)}...</div>
                     {booking.status === 'confirmed' && <div className="text-green-400 text-xs flex items-center gap-1"><span>Ready for Ascension</span><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg></div>}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* --- MESSAGES TAB --- */}
      {activeTab === 'messages' && (
        <div className="space-y-8 animate-[fadeIn_0.5s_ease-out]">
          {messages.length === 0 ? (
            <div className="glass rounded-[3rem] p-16 text-center border-white/5">
              <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>
              </div>
              <h3 className="text-2xl cinzel text-white mb-4">No Inquiries</h3>
              <p className="text-gray-400 mb-8 max-w-lg mx-auto leading-relaxed">
                The silence of the void is peaceful. If you seek answers, use the form at the bottom of the page.
              </p>
            </div>
          ) : (
            <div className="grid gap-6">
              {messages.map(msg => (
                <div key={msg.id} className="glass rounded-[2.5rem] p-8 border border-white/5 relative overflow-hidden">
                   <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-violet-500/30 to-transparent" />
                   
                   <div className="flex justify-between items-start mb-6">
                     <div>
                       <h3 className="text-violet-300 font-bold uppercase text-xs tracking-widest mb-1">Your Query</h3>
                       <p className="text-white text-lg italic">"{msg.query}"</p>
                       <p className="text-gray-500 text-xs mt-2">{new Date(msg.createdAt).toLocaleDateString()}</p>
                     </div>
                     <span className={`px-3 py-1 rounded-full text-[10px] uppercase font-bold tracking-wider border ${msg.isReplied ? 'bg-blue-500/10 text-blue-400 border-blue-500/20' : 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20'}`}>
                        {msg.isReplied ? 'Answered' : 'Awaiting'}
                     </span>
                   </div>

                   {msg.adminReply && (
                     <div className="bg-white/5 rounded-2xl p-6 border border-white/10 animate-[fadeIn_0.5s_ease-out]">
                        <div className="flex items-center gap-3 mb-3">
                          <div className="w-8 h-8 rounded-full bg-violet-600 flex items-center justify-center text-white">
                            <span className="text-xs">CW</span>
                          </div>
                          <h4 className="cinzel text-white text-sm">Cosmic Response</h4>
                        </div>
                        <p className="text-gray-300 leading-relaxed text-sm mb-6">{msg.adminReply}</p>
                        
                        <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                          <span className="text-xs text-gray-500 uppercase tracking-widest">Was this helpful?</span>
                          
                          {msg.satisfaction ? (
                             <div className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-2 ${msg.satisfaction === 'satisfied' ? 'text-green-400 bg-green-500/10' : 'text-red-400 bg-red-500/10'}`}>
                               {msg.satisfaction === 'satisfied' ? (
                                 <><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg> Satisfied</>
                               ) : (
                                 <><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg> Not Satisfied</>
                               )}
                             </div>
                          ) : (
                            <div className="flex gap-3">
                              <button 
                                onClick={() => handleSatisfaction(msg.id, 'satisfied')}
                                className="px-4 py-1.5 rounded-full glass border border-green-500/30 text-green-400 hover:bg-green-500 hover:text-white transition-all text-xs font-bold uppercase tracking-wider flex items-center gap-1"
                              >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                                Satisfied
                              </button>
                              <button 
                                onClick={() => handleSatisfaction(msg.id, 'unsatisfied')}
                                className="px-4 py-1.5 rounded-full glass border border-red-500/30 text-red-400 hover:bg-red-500 hover:text-white transition-all text-xs font-bold uppercase tracking-wider flex items-center gap-1"
                              >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                                Not Satisfied
                              </button>
                            </div>
                          )}
                        </div>
                     </div>
                   )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default MyPortal;
