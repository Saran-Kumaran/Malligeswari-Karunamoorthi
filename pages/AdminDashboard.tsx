
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { mockApi } from '../services/mockApi';
import { Booking, Message } from '../types';
import { SERVICES } from '../constants';

const AdminDashboard: React.FC = () => {
  const navigate = useNavigate();
  // Dashboard State
  const [activeTab, setActiveTab] = useState<'bookings' | 'messages'>('bookings');
  
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  
  const [loading, setLoading] = useState(true);
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
  
  // Message Reply State
  const [replyingTo, setReplyingTo] = useState<string | null>(null);
  const [replyText, setReplyText] = useState('');

  const [toast, setToast] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const role = localStorage.getItem('cw_user_role');
    const email = localStorage.getItem('cw_user_email');
    
    // Strict Admin Check
    if (role === 'admin' && email) {
      setIsAdmin(true);
      fetchData();
    } else {
      navigate('/login');
    }
  }, [navigate]);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [bookingsData, messagesData] = await Promise.all([
        mockApi.getBookings(),
        mockApi.getAllMessages()
      ]);
      setBookings(bookingsData.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()));
      setMessages(messagesData.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()));
    } catch (error) {
      showToast("Failed to fetch cosmic records.");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('cw_user_email');
    localStorage.removeItem('cw_user_name');
    localStorage.removeItem('cw_user_role');
    window.dispatchEvent(new Event('storage'));
    navigate('/login');
  };

  const showToast = (message: string) => {
    setToast(message);
    setTimeout(() => setToast(null), 4000);
  };

  // --- BOOKING ACTIONS ---
  const handleDeleteBooking = async (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    if (confirm('Are you sure you want to delete this cosmic record permanently?')) {
      try {
        setBookings(prev => prev.filter(b => b.id !== id));
        await mockApi.deleteBooking(id);
        showToast("Record removed from the ether.");
      } catch (error) {
        console.error("Delete failed", error);
        showToast("Failed to delete record.");
        fetchData(); // Revert on failure
      }
    }
  };

  const handleStatusUpdate = async (e: React.MouseEvent, id: string, status: Booking['status']) => {
    e.stopPropagation();
    try {
      // Optimistic update
      setBookings(prev => prev.map(b => b.id === id ? { ...b, status } : b));
      await mockApi.updateBookingStatus(id, status);
      showToast(`Status shifted to ${status}. Client notified.`);
    } catch (error) {
      showToast("Failed to update status.");
      fetchData(); // Revert
    }
  };

  // --- MESSAGE ACTIONS ---
  const handleReplySubmit = async (id: string) => {
    if (!replyText.trim()) return;
    try {
      await mockApi.replyToMessage(id, replyText);
      showToast("Reply transmitted to user portal.");
      setReplyingTo(null);
      setReplyText('');
      fetchData(); // Refresh to show replied status
    } catch (error) {
      showToast("Failed to send reply.");
    }
  };

  const getServiceName = (id: string) => SERVICES.find(s => s.id === id)?.title || 'Unknown';

  const filteredBookings = bookings.filter(booking => 
    statusFilter === 'all' || booking.status === statusFilter
  );

  if (!isAdmin) {
    return (
        <div className="min-h-screen flex items-center justify-center">
            <div className="w-12 h-12 border-4 border-violet-500 border-t-transparent rounded-full animate-spin" />
        </div>
    );
  }

  return (
    <div className="px-6 py-20 max-w-7xl mx-auto space-y-12 relative">
      {/* Admin Toast */}
      {toast && (
        <div className="fixed top-24 right-10 z-[110] glass bg-violet-600/90 text-white px-6 py-4 rounded-2xl shadow-2xl border border-white/20 animate-[slideIn_0.4s_ease-out]">
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 bg-white rounded-full animate-ping" />
            <p className="text-sm font-medium">{toast}</p>
          </div>
        </div>
      )}

      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-4xl cinzel">Admin Sanctuary</h1>
          <p className="text-violet-400 tracking-widest uppercase text-xs mt-2">Managing the Universal Flow</p>
        </div>
        
        <div className="flex flex-wrap items-center gap-4">
          <div className="glass p-1 rounded-2xl flex border border-white/10">
            <button 
              onClick={() => setActiveTab('bookings')}
              className={`px-6 py-2 rounded-xl text-sm font-bold uppercase tracking-wider transition-all ${activeTab === 'bookings' ? 'bg-violet-600 text-white shadow-lg' : 'text-gray-400 hover:text-white'}`}
            >
              Bookings
            </button>
            <button 
              onClick={() => setActiveTab('messages')}
              className={`px-6 py-2 rounded-xl text-sm font-bold uppercase tracking-wider transition-all ${activeTab === 'messages' ? 'bg-violet-600 text-white shadow-lg' : 'text-gray-400 hover:text-white'}`}
            >
              Messages
            </button>
          </div>

          <div className="glass px-6 py-3 rounded-2xl flex items-center space-x-3 border border-white/10">
            <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
            <span className="text-sm font-semibold">Active Portal</span>
          </div>

          <button 
            onClick={handleLogout}
            className="glass px-6 py-3 rounded-2xl text-red-300 hover:text-red-200 border border-red-500/20 hover:bg-red-500/10 transition-colors text-sm font-bold uppercase tracking-wider"
          >
            Logout
          </button>
        </div>
      </header>

      {/* --- BOOKINGS TAB --- */}
      {activeTab === 'bookings' && (
        <div className="space-y-6 animate-[fadeIn_0.5s_ease-out]">
           <div className="flex justify-end">
             <div className="glass px-4 py-2 rounded-xl border border-white/10 flex items-center space-x-3">
                <label className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">Filter:</label>
                <select 
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="bg-transparent text-sm text-violet-300 font-medium focus:outline-none cursor-pointer"
                >
                  <option value="all" className="bg-[#0a0612]">All</option>
                  <option value="pending" className="bg-[#0a0612]">Pending</option>
                  <option value="confirmed" className="bg-[#0a0612]">Confirmed</option>
                  <option value="cancelled" className="bg-[#0a0612]">Cancelled</option>
                </select>
              </div>
           </div>

           <div className="glass rounded-[3rem] overflow-hidden border border-white/5">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-white/5 border-b border-white/5">
                  <tr>
                    <th className="px-8 py-6 text-xs uppercase tracking-widest text-gray-500 font-bold">Client</th>
                    <th className="px-8 py-6 text-xs uppercase tracking-widest text-gray-500 font-bold">Service</th>
                    <th className="px-8 py-6 text-xs uppercase tracking-widest text-gray-500 font-bold">Timing</th>
                    <th className="px-8 py-6 text-xs uppercase tracking-widest text-gray-500 font-bold">Status</th>
                    <th className="px-8 py-6 text-xs uppercase tracking-widest text-gray-500 font-bold text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {loading ? (
                    <tr><td colSpan={5} className="text-center py-20 italic text-gray-500">Retrieving records...</td></tr>
                  ) : filteredBookings.length === 0 ? (
                    <tr><td colSpan={5} className="text-center py-20 italic text-gray-500">No requests found.</td></tr>
                  ) : (
                    filteredBookings.map((booking) => (
                      <tr 
                        key={booking.id} 
                        className="hover:bg-white/[0.04] transition-colors group cursor-pointer"
                        onClick={() => setSelectedBooking(booking)}
                      >
                        <td className="px-8 py-6">
                          <div className="font-bold text-gray-200">{booking.clientName}</div>
                          <div className="text-xs text-gray-500 mt-1">{booking.clientEmail}</div>
                        </td>
                        <td className="px-8 py-6">
                          <span className="text-sm text-violet-300 font-cinzel">{getServiceName(booking.serviceId)}</span>
                        </td>
                        <td className="px-8 py-6">
                          <span className="text-sm text-gray-300 block">{booking.date}</span>
                          <span className="text-xs text-violet-400">{booking.timeSlot}</span>
                        </td>
                        <td className="px-8 py-6">
                          <span className={`px-4 py-1.5 rounded-full text-[10px] uppercase tracking-widest font-bold ${
                            booking.status === 'confirmed' ? 'bg-green-500/20 text-green-400' : 
                            booking.status === 'pending' ? 'bg-yellow-500/20 text-yellow-400' : 
                            'bg-red-500/20 text-red-400'
                          }`}>
                            {booking.status}
                          </span>
                        </td>
                        <td className="px-8 py-6">
                          <div className="flex items-center justify-end gap-2">
                            {/* Confirm Button */}
                            <button 
                              onClick={(e) => booking.status !== 'confirmed' && handleStatusUpdate(e, booking.id, 'confirmed')}
                              disabled={booking.status === 'confirmed'}
                              className={`w-10 h-10 rounded-full flex items-center justify-center transition-all border ${booking.status === 'confirmed' ? 'bg-green-500/5 border-green-500/10 text-green-500/30 cursor-default opacity-50' : 'glass text-gray-400 hover:text-green-400 border-white/5 hover:bg-green-500/10 cursor-pointer'}`}
                              title="Confirm"
                            >
                              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                            </button>

                            {/* Cancel Button (Added) */}
                            <button 
                              onClick={(e) => booking.status !== 'cancelled' && handleStatusUpdate(e, booking.id, 'cancelled')}
                              disabled={booking.status === 'cancelled'}
                              className={`w-10 h-10 rounded-full flex items-center justify-center transition-all border ${booking.status === 'cancelled' ? 'bg-yellow-500/5 border-yellow-500/10 text-yellow-500/30 cursor-default opacity-50' : 'glass text-gray-400 hover:text-yellow-400 border-white/5 hover:bg-yellow-500/10 cursor-pointer'}`}
                              title="Cancel"
                            >
                              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                            </button>

                            {/* Delete Button */}
                            <button 
                              onClick={(e) => handleDeleteBooking(e, booking.id)}
                              className="w-10 h-10 rounded-full glass flex items-center justify-center text-gray-400 hover:text-red-400 transition-colors border-white/5 hover:bg-red-500/10 cursor-pointer"
                              title="Delete"
                            >
                              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
           </div>
        </div>
      )}

      {/* --- MESSAGES TAB --- */}
      {activeTab === 'messages' && (
        <div className="space-y-6 animate-[fadeIn_0.5s_ease-out]">
           <div className="grid gap-6">
             {messages.length === 0 ? (
                <div className="text-center py-20 text-gray-500 glass rounded-[3rem]">No cosmic inquiries found.</div>
             ) : (
                messages.map(msg => (
                  <div key={msg.id} className="glass rounded-[2rem] p-8 border border-white/5 flex flex-col gap-6">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="text-xl text-white font-bold">{msg.userName}</h3>
                        <p className="text-violet-400 text-sm">{msg.userEmail}</p>
                        <p className="text-xs text-gray-500 mt-1">{new Date(msg.createdAt).toLocaleString()}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        {msg.satisfaction && (
                          <span className={`px-4 py-1 rounded-full text-[10px] uppercase font-bold tracking-wider ${msg.satisfaction === 'satisfied' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                            {msg.satisfaction}
                          </span>
                        )}
                        <span className={`px-4 py-1 rounded-full text-[10px] uppercase font-bold tracking-wider ${msg.isReplied ? 'bg-blue-500/20 text-blue-400' : 'bg-yellow-500/20 text-yellow-400'}`}>
                          {msg.isReplied ? 'Replied' : 'Pending'}
                        </span>
                      </div>
                    </div>

                    <div className="bg-white/5 p-6 rounded-xl border border-white/5">
                      <p className="text-gray-300 italic">"{msg.query}"</p>
                    </div>

                    {msg.adminReply && (
                      <div className="pl-6 border-l-2 border-violet-500/30">
                         <p className="text-xs uppercase text-violet-400 font-bold mb-2">Your Reply:</p>
                         <p className="text-gray-400 text-sm">{msg.adminReply}</p>
                      </div>
                    )}

                    {!msg.isReplied && (
                      <div className="mt-2">
                         {replyingTo === msg.id ? (
                           <div className="space-y-4 animate-[fadeIn_0.3s_ease-out]">
                             <textarea 
                               className="w-full bg-[#0a0612] border border-white/20 rounded-xl p-4 text-white focus:border-violet-500 outline-none"
                               rows={4}
                               placeholder="Write your cosmic guidance here..."
                               value={replyText}
                               onChange={e => setReplyText(e.target.value)}
                             />
                             <div className="flex gap-3">
                               <button 
                                 onClick={() => handleReplySubmit(msg.id)}
                                 className="px-6 py-2 bg-violet-600 rounded-full text-white text-sm font-bold uppercase hover:bg-violet-500 transition-colors"
                               >
                                 Send Reply
                               </button>
                               <button 
                                 onClick={() => { setReplyingTo(null); setReplyText(''); }}
                                 className="px-6 py-2 glass rounded-full text-gray-400 text-sm font-bold uppercase hover:bg-white/10 transition-colors"
                               >
                                 Cancel
                               </button>
                             </div>
                           </div>
                         ) : (
                           <button 
                             onClick={() => setReplyingTo(msg.id)}
                             className="text-violet-400 text-sm font-bold uppercase tracking-wider hover:text-white transition-colors flex items-center gap-2"
                           >
                             <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6" /></svg>
                             Reply
                           </button>
                         )}
                      </div>
                    )}
                  </div>
                ))
             )}
           </div>
        </div>
      )}

      {/* Booking Details Modal (Reused) */}
      {selectedBooking && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
          <div 
            className="absolute inset-0 bg-[#0a0612]/80 backdrop-blur-md animate-[fadeIn_0.3s_ease-out]" 
            onClick={() => setSelectedBooking(null)} 
          />
          <div className="relative glass w-full max-w-2xl rounded-[3rem] overflow-hidden border border-white/10 shadow-2xl animate-[scaleIn_0.4s_ease-out] flex flex-col">
            <div className="px-10 py-8 bg-white/5 border-b border-white/5 flex items-center justify-between">
              <div>
                <h2 className="text-3xl cinzel text-white">Booking Insight</h2>
                <p className="text-violet-400 text-xs uppercase tracking-widest mt-1">Detailed Record Analysis</p>
              </div>
              <button onClick={() => setSelectedBooking(null)} className="w-12 h-12 rounded-full glass hover:bg-white/10 transition-colors flex items-center justify-center text-gray-400 hover:text-white">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>
            <div className="p-10 space-y-8 overflow-y-auto max-h-[60vh] custom-scrollbar">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-1">
                  <label className="text-[10px] uppercase tracking-[0.2em] text-gray-500 font-bold">Client Information</label>
                  <p className="text-xl text-white font-medium">{selectedBooking.clientName}</p>
                  <p className="text-sm text-violet-300">{selectedBooking.clientEmail}</p>
                  <p className="text-sm text-gray-400">{selectedBooking.clientPhone}</p>
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] uppercase tracking-[0.2em] text-gray-500 font-bold">Session Modality</label>
                  <p className="text-xl text-white cinzel">{getServiceName(selectedBooking.serviceId)}</p>
                  <p className="text-sm text-gray-400">Date: {selectedBooking.date}</p>
                  <p className="text-sm text-violet-400">Time: {selectedBooking.timeSlot}</p>
                </div>
              </div>
              <div className="h-px bg-white/5" />
              <div className="space-y-3">
                <label className="text-[10px] uppercase tracking-[0.2em] text-gray-500 font-bold">Celestial Intent / Message</label>
                <div className="bg-white/5 rounded-2xl p-6 border border-white/5 min-h-[120px]">
                  <p className="text-gray-300 leading-relaxed italic">{selectedBooking.message || "No specific intentions were whispered in the booking form."}</p>
                </div>
              </div>
            </div>
            <div className="px-10 py-8 bg-white/5 border-t border-white/5 flex gap-4">
              <button 
                onClick={(e) => { handleStatusUpdate(e, selectedBooking.id, 'confirmed'); setSelectedBooking(null); }}
                className="flex-1 py-4 bg-violet-600 rounded-2xl text-white font-bold uppercase tracking-widest hover:bg-violet-500 transition-all text-sm"
              >
                Confirm Session
              </button>
              <button 
                onClick={(e) => { handleStatusUpdate(e, selectedBooking.id, 'cancelled'); setSelectedBooking(null); }}
                className="flex-1 py-4 glass bg-orange-500/20 text-orange-200 border-orange-500/30 rounded-2xl font-bold uppercase tracking-widest hover:bg-orange-500/30 transition-all text-sm"
              >
                Cancel Session
              </button>
            </div>
          </div>
        </div>
      )}
      
      <style>{`
        .custom-scrollbar::-webkit-scrollbar { width: 4px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(139, 92, 246, 0.3); border-radius: 10px; }
        @keyframes scaleIn { from { opacity: 0; transform: scale(0.95); } to { opacity: 1; transform: scale(1); } }
        @keyframes slideIn { from { opacity: 0; transform: translateX(50px); } to { opacity: 1; transform: translateX(0); } }
      `}</style>
    </div>
  );
};

export default AdminDashboard;
