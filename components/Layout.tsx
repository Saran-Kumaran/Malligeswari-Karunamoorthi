
import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import StarBackground from './StarBackground';
import { mockApi } from '../services/mockApi';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [userName, setUserName] = useState<string | null>(null);
  const [userRole, setUserRole] = useState<string | null>(null);
  const location = useLocation();
  const navigate = useNavigate();

  // Contact Form State
  const [msgName, setMsgName] = useState('');
  const [msgEmail, setMsgEmail] = useState('');
  const [msgQuery, setMsgQuery] = useState('');
  const [msgLoading, setMsgLoading] = useState(false);
  const [msgSuccess, setMsgSuccess] = useState(false);

  const checkUser = () => {
    const email = localStorage.getItem('cw_user_email');
    const name = localStorage.getItem('cw_user_name');
    const role = localStorage.getItem('cw_user_role');
    setUserEmail(email);
    setUserName(name);
    setUserRole(role);
    
    // Auto-fill contact form if logged in
    if (name) setMsgName(name);
    if (email) setMsgEmail(email);
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    
    checkUser();
    window.addEventListener('storage', checkUser);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('storage', checkUser);
    };
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
    checkUser(); 
  }, [location.pathname]);

  const handleLogout = () => {
    localStorage.removeItem('cw_user_email');
    localStorage.removeItem('cw_user_name');
    localStorage.removeItem('cw_user_role'); 
    setUserEmail(null);
    setUserRole(null);
    navigate('/');
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    setMsgLoading(true);
    try {
      await mockApi.createMessage(msgName, msgEmail, msgQuery);
      setMsgSuccess(true);
      setMsgQuery('');
      setTimeout(() => setMsgSuccess(false), 5000);
    } catch (error) {
      console.error("Failed to send message", error);
      alert("Transmission failed. The cosmic lines are busy.");
    } finally {
      setMsgLoading(false);
    }
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'The Galaxy', path: '/about' },
    { name: 'The Coach', path: '/coach' },
    { name: 'Vision', path: '/vision' },
    { name: 'Services', path: '/services' }
  ];

  // Don't show contact form on Admin Dashboard or My Portal (cleaner look)
  const showContactForm = location.pathname !== '/admin' && location.pathname !== '/my-portal';

  return (
    <div className="min-h-screen selection:bg-violet-500 selection:text-white flex flex-col">
      <StarBackground />
      
      {/* Floating Action Button */}
      <Link 
        to="/book"
        className="fixed bottom-10 right-10 z-[100] w-16 h-16 bg-violet-600 rounded-full flex items-center justify-center text-white shadow-[0_0_20px_rgba(157,78,221,0.5)] hover:scale-110 transition-transform animate-pulse group"
        title="Book a Session Now"
      >
        <svg className="w-8 h-8 group-hover:rotate-12 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      </Link>

      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-6 py-4 flex items-center justify-between ${isScrolled ? 'glass py-3' : 'bg-transparent'}`}>
        <Link to="/" className="text-2xl font-bold tracking-widest cinzel text-white group">
          COSMIC <span className="text-violet-400 group-hover:text-violet-300 transition-colors">WHISPERS</span>
        </Link>
        
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-sm font-medium tracking-widest uppercase transition-all duration-300 relative group ${location.pathname === link.path ? 'text-violet-400' : 'text-gray-300 hover:text-white'}`}
            >
              {link.name}
              <span className={`absolute -bottom-1 left-0 h-[1px] bg-violet-400 transition-all duration-300 ${location.pathname === link.path ? 'w-full' : 'w-0 group-hover:w-full'}`} />
            </Link>
          ))}

          {/* Admin Dashboard Link */}
          {userRole === 'admin' && (
            <Link
              to="/admin"
              className={`text-sm font-bold tracking-widest uppercase transition-all duration-300 relative group ${location.pathname === '/admin' ? 'text-amber-400' : 'text-amber-500/80 hover:text-amber-300'}`}
            >
              Dashboard
              <span className={`absolute -bottom-1 left-0 h-[1px] bg-amber-400 transition-all duration-300 ${location.pathname === '/admin' ? 'w-full' : 'w-0 group-hover:w-full'}`} />
            </Link>
          )}

           {/* User Portal Link */}
           {userEmail && userRole !== 'admin' && (
            <Link
              to="/my-portal"
              className={`text-sm font-bold tracking-widest uppercase transition-all duration-300 relative group ${location.pathname === '/my-portal' ? 'text-violet-400' : 'text-violet-300 hover:text-white'}`}
            >
              My Portal
              <span className={`absolute -bottom-1 left-0 h-[1px] bg-violet-400 transition-all duration-300 ${location.pathname === '/my-portal' ? 'w-full' : 'w-0 group-hover:w-full'}`} />
            </Link>
          )}
          
          <div className="flex items-center space-x-6 pl-4 border-l border-white/10">
            {userEmail ? (
              <div className="flex items-center gap-4">
                <span className="text-xs text-violet-300 font-medium hidden lg:block">
                  Hello, {userRole === 'admin' ? 'Admin' : 'Cosmic Soul'}
                </span>
                <button
                  onClick={handleLogout}
                  className="text-sm font-medium tracking-widest uppercase text-gray-300 hover:text-red-300 transition-colors"
                >
                  Logout
                </button>
              </div>
            ) : (
              <Link
                to="/login"
                className="text-sm font-medium tracking-widest uppercase text-gray-300 hover:text-white transition-colors"
              >
                Login
              </Link>
            )}
            
            <Link
              to="/book"
              className="px-6 py-2 rounded-full bg-violet-600 hover:bg-violet-500 text-white font-semibold transition-all duration-300 hover:scale-105 hover:shadow-[0_0_20px_rgba(157,78,221,0.5)]"
            >
              Book a Session Now
            </Link>
          </div>
        </div>
      </nav>

      <main className="pt-24 flex-grow">
        {children}
      </main>

      {/* Cosmic Inquiries (Contact) Form */}
      {showContactForm && (
        <section className="py-20 px-6 border-t border-white/5 relative overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-violet-600/5 blur-[100px] rounded-full -z-10" />
          <div className="max-w-4xl mx-auto glass rounded-[3rem] p-10 md:p-16 border border-white/10 shadow-2xl flex flex-col md:flex-row gap-12 items-center">
            <div className="md:w-1/2 space-y-6">
              <h2 className="text-3xl md:text-4xl cinzel text-white">cosmic enquiry</h2>
              <p className="text-gray-400 leading-relaxed">
                Have a question for the universe or our healers? Send your transmission below. Our cosmic administrators will align with your query and respond shortly.
              </p>
              <div className="flex gap-4 pt-4">
                <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-violet-400">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                </div>
                <div>
                  <h4 className="cinzel text-white">Sacred Email</h4>
                  <p className="text-sm text-gray-500">malligeswarikarunamoorthi@gmail.com</p>
                </div>
              </div>
            </div>
            
            <form onSubmit={handleSendMessage} className="md:w-1/2 w-full space-y-4">
              {msgSuccess ? (
                 <div className="bg-green-500/10 border border-green-500/20 rounded-2xl p-8 text-center animate-[scaleIn_0.3s_ease-out]">
                    <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                      <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                    </div>
                    <h3 className="cinzel text-xl text-white">Transmission Sent</h3>
                    <p className="text-sm text-green-300 mt-2">Check 'My Portal' for the celestial reply.</p>
                 </div>
              ) : (
                <>
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase tracking-widest text-gray-500 font-bold ml-2">Your Name</label>
                    <input 
                      required 
                      type="text" 
                      value={msgName}
                      onChange={e => setMsgName(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-violet-500 outline-none transition-all placeholder:text-gray-600"
                      placeholder="Enter your name"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase tracking-widest text-gray-500 font-bold ml-2">Your Email</label>
                    <input 
                      required 
                      type="email" 
                      value={msgEmail}
                      onChange={e => setMsgEmail(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-violet-500 outline-none transition-all placeholder:text-gray-600"
                      placeholder="Enter your email"
                      readOnly={!!userEmail} // Lock if logged in
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase tracking-widest text-gray-500 font-bold ml-2">Your Query</label>
                    <textarea 
                      required 
                      rows={3} 
                      value={msgQuery}
                      onChange={e => setMsgQuery(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-violet-500 outline-none transition-all placeholder:text-gray-600 resize-none"
                      placeholder="What does the universe whisper to you?"
                    />
                  </div>
                  <button 
                    disabled={msgLoading} 
                    className="w-full py-4 bg-violet-600 rounded-xl text-white font-bold uppercase tracking-widest hover:bg-violet-500 transition-all flex items-center justify-center gap-2"
                  >
                    {msgLoading ? 'Transmitting...' : 'Send to Cosmos'}
                  </button>
                </>
              )}
            </form>
          </div>
        </section>
      )}

      <footer className="py-12 px-6 border-t border-white/5 glass">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <h3 className="text-xl font-bold cinzel mb-4">Cosmic Whispers Healing</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Your portal to transcendental healing and spiritual awakening. Realign your frequencies with the heartbeat of the universe.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-violet-400 tracking-wider uppercase text-sm">Quick Navigation</h4>
            <div className="grid grid-cols-2 gap-2 text-sm text-gray-400">
              {navLinks.map(l => (
                <Link key={l.path} to={l.path} className="hover:text-white transition-colors">{l.name}</Link>
              ))}
              {!userEmail && <Link to="/login" className="hover:text-white transition-colors">Login</Link>}
              {!userEmail && <Link to="/signup" className="hover:text-white transition-colors">Signup</Link>}
            </div>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-violet-400 tracking-wider uppercase text-sm">Sacred Contact</h4>
            <p className="text-gray-400 text-sm">Celestial Office: B.Komarapalayam, Tamil Nadu 7</p>
            <p className="text-gray-400 text-sm mt-2">Email: malligeswarikarunamoorthi@gmail.com</p>
          </div>
        </div>
        <div className="mt-12 text-center text-xs text-gray-500 tracking-widest uppercase">
          &copy; {new Date().getFullYear()} Cosmic Whispers Healing. All Rights Reserved.
        </div>
      </footer>
    </div>
  );
};

export default Layout;
