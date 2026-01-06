
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { mockApi } from '../services/mockApi';

const ADMIN_CREDENTIALS = {
  email: 'malligeswarikarunamoorthi@gmail.com',
  password: 'mallikaruna@123'
};

const Login: React.FC = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    // 1. Check for Admin Credentials first
    if (email === ADMIN_CREDENTIALS.email) {
      if (password === ADMIN_CREDENTIALS.password) {
        // Set Admin Session
        localStorage.setItem('cw_user_email', email);
        localStorage.setItem('cw_user_name', 'Cosmic Administrator');
        localStorage.setItem('cw_user_role', 'admin'); // Distinct role
        
        window.dispatchEvent(new Event('storage'));
        
        // Slight delay for UX
        setTimeout(() => {
          navigate('/admin');
        }, 500);
        return;
      } else {
        setError("Invalid Celestial Credentials for Admin Access.");
        setLoading(false);
        return;
      }
    }

    // 2. Regular User Login
    try {
      // Validate against Database
      const user = await mockApi.login(email, password);

      // Save Session
      localStorage.setItem('cw_user_email', user.email);
      localStorage.setItem('cw_user_name', user.name);
      localStorage.setItem('cw_user_role', 'user');
      
      window.dispatchEvent(new Event('storage')); // Trigger update in Layout
      navigate('/');
    } catch (err: any) {
      setError(err.message || "Credentials not recognized by the stars.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 md:px-6 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-violet-600/20 blur-[80px] md:blur-[100px] rounded-full -z-10 animate-pulse" />
      
      <div className="glass p-8 md:p-14 rounded-[2rem] md:rounded-[3rem] w-full max-w-lg border border-white/10 shadow-[0_0_50px_rgba(139,92,246,0.15)] animate-[fadeIn_0.6s_ease-out]">
        <div className="text-center mb-8 md:mb-10 space-y-3">
          <h1 className="text-3xl md:text-4xl cinzel text-white animate-glow">Celestial Login</h1>
          <p className="text-violet-300 text-[10px] md:text-xs uppercase tracking-[0.2em] font-medium">Return to your sacred journey</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-5 md:space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-widest text-gray-500 font-bold ml-4">Cosmic Identity (Email)</label>
            <input 
              type="email" 
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-3 md:px-6 md:py-4 text-white focus:border-violet-500 focus:bg-white/10 outline-none transition-all placeholder:text-gray-500"
              placeholder="starseed@universe.com"
            />
          </div>
          <div className="space-y-2">
            <div className="flex justify-between items-center ml-4 mr-2">
               <label className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">Secret Key (Password)</label>
               <a href="#" className="text-[10px] text-violet-400 hover:text-white transition-colors">Lost Key?</a>
            </div>
            <div className="relative">
              <input 
                type={showPassword ? "text" : "password"} 
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-3 md:px-6 md:py-4 pr-12 text-white focus:border-violet-500 focus:bg-white/10 outline-none transition-all placeholder:text-gray-500"
                placeholder="••••••••"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white transition-colors focus:outline-none p-1"
                aria-label="Toggle password visibility"
              >
                {showPassword ? (
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 0 0 1.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.451 10.451 0 0 1 12 4.5c4.756 0 8.773 3.162 10.065 7.498a10.522 10.522 0 0 1-4.293 5.774M6.228 6.228 3 3m3.228 3.228 3.65 3.65m7.894 7.894L21 21m-3.228-3.228-3.65-3.65m0 0a3 3 0 1 0-4.243-4.243m4.242 4.242L9.88 9.88" />
                  </svg>
                ) : (
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                  </svg>
                )}
              </button>
            </div>
          </div>

          {error && (
            <div className="text-center p-3 bg-red-500/10 border border-red-500/20 rounded-xl text-red-300 text-xs">
              {error}
            </div>
          )}

          <button 
            type="submit" 
            disabled={loading}
            className="w-full py-4 md:py-5 bg-violet-600 rounded-full text-white font-bold uppercase tracking-widest hover:scale-[1.02] active:scale-95 transition-all shadow-lg shadow-violet-900/30 flex items-center justify-center mt-4 text-sm md:text-base"
          >
            {loading ? (
               <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : "Align & Enter"}
          </button>
        </form>

        <div className="mt-8 md:mt-10 text-center space-y-4">
          <div className="flex items-center justify-center gap-4 opacity-50">
             <div className="h-px bg-white/20 w-16"></div>
             <span className="text-xs text-gray-400 uppercase tracking-widest">Or</span>
             <div className="h-px bg-white/20 w-16"></div>
          </div>
          
          <p className="text-gray-400 text-sm">
            Not yet awakened?{' '}
            <Link to="/signup" className="text-violet-400 hover:text-white transition-colors border-b border-violet-400/30 pb-0.5 hover:border-white font-medium">
              Begin your journey here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
