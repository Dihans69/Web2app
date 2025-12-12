
import React, { useState } from 'react';
import { X, Mail, Lock, User, Github, Chrome, ArrowRight, Loader2, ShieldAlert, Fingerprint } from 'lucide-react';

interface AuthModalProps {
  initialMode: 'login' | 'signup';
  onClose: () => void;
  onAuthSuccess: (user: { name: string; email: string }) => void;
  onAdminLogin: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ initialMode, onClose, onAuthSuccess, onAdminLogin }) => {
  const [mode, setMode] = useState<'login' | 'signup'>(initialMode);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isBiometricLoading, setIsBiometricLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    // ADMIN CREDENTIAL CHECK
    // ID: DIHANS
    // Pass: Dihans@69
    if (email === 'DIHANS' && password === 'Dihans@69') {
      setTimeout(() => {
        setIsLoading(false);
        onAdminLogin();
        onClose();
      }, 1000);
      return;
    }

    // Standard User Validation
    if (!email || !password) {
      setError('Please fill in all fields');
      setIsLoading(false);
      return;
    }

    if (mode === 'signup' && !name) {
      setError('Please enter your name');
      setIsLoading(false);
      return;
    }

    // Simulate API call for normal users
    setTimeout(() => {
      setIsLoading(false);
      // Mock success
      onAuthSuccess({
        name: mode === 'signup' ? name : email.split('@')[0],
        email: email
      });
    }, 1500);
  };

  const handleBiometricAuth = () => {
    setIsBiometricLoading(true);
    // Simulate biometric delay
    setTimeout(() => {
        setIsBiometricLoading(false);
        onAuthSuccess({
            name: 'Bio User',
            email: 'user@biometric.auth'
        });
        onClose();
    }, 2000);
  };

  const toggleMode = () => {
    setMode(mode === 'login' ? 'signup' : 'login');
    setError('');
  };

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-md bg-slate-900 rounded-2xl border border-slate-800 shadow-2xl overflow-hidden">
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white transition-colors p-1"
        >
          <X size={20} />
        </button>

        {/* Header */}
        <div className="p-8 pb-0 text-center">
          <h2 className="text-2xl font-bold text-white mb-2">
            {mode === 'login' ? 'Welcome Back' : 'Create Account'}
          </h2>
          <p className="text-slate-400 text-sm">
            {mode === 'login' 
              ? 'Enter your credentials to access your dashboard' 
              : 'Start building native apps in minutes'}
          </p>
        </div>

        {/* Form */}
        <div className="p-8">
          
          {/* Social Login Buttons */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            <button className="flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-700 text-white py-2.5 rounded-lg border border-slate-700 transition-colors text-sm font-medium">
              <Github size={18} />
              GitHub
            </button>
            <button className="flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-700 text-white py-2.5 rounded-lg border border-slate-700 transition-colors text-sm font-medium">
              <Chrome size={18} />
              Google
            </button>
          </div>

          <div className="relative mb-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-slate-800"></div>
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-slate-900 px-2 text-slate-500">Or continue with</span>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'signup' && (
              <div className="space-y-1">
                <label className="text-xs font-medium text-slate-400 uppercase">Full Name</label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="John Doe"
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg py-2.5 pl-10 pr-4 text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all placeholder-slate-600"
                  />
                </div>
              </div>
            )}

            <div className="space-y-1">
              <label className="text-xs font-medium text-slate-400 uppercase">
                {mode === 'login' ? 'Email or Admin ID' : 'Email Address'}
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                <input
                  type="text"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={mode === 'login' ? "name@company.com or ID" : "name@company.com"}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg py-2.5 pl-10 pr-4 text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all placeholder-slate-600"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-medium text-slate-400 uppercase">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg py-2.5 pl-10 pr-4 text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all placeholder-slate-600"
                />
              </div>
            </div>

            {error && (
              <div className="text-red-400 text-xs bg-red-400/10 p-2 rounded border border-red-400/20 text-center flex items-center justify-center gap-2">
                <ShieldAlert size={14} />
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={isLoading || isBiometricLoading}
              className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 rounded-lg shadow-lg shadow-blue-900/20 transition-all flex items-center justify-center gap-2 mt-2 disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <Loader2 size={18} className="animate-spin" />
              ) : (
                <>
                  {mode === 'login' ? 'Sign In' : 'Create Account'}
                  <ArrowRight size={18} />
                </>
              )}
            </button>
          </form>

          {mode === 'login' && (
              <div className="mt-4 pt-4 border-t border-slate-800 text-center">
                  <button 
                      type="button"
                      onClick={handleBiometricAuth}
                      disabled={isLoading || isBiometricLoading}
                      className="flex items-center justify-center gap-2 w-full py-2.5 rounded-lg border border-slate-700 bg-slate-900 hover:bg-slate-800 text-slate-300 transition-colors"
                  >
                      {isBiometricLoading ? (
                        <div className="flex items-center gap-2">
                            <div className="w-4 h-4 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                            <span>Scanning...</span>
                        </div>
                      ) : (
                        <>
                            <Fingerprint size={18} className="text-blue-500" />
                            <span>Login with Biometrics</span>
                        </>
                      )}
                  </button>
              </div>
          )}

          <div className="mt-6 text-center">
            <p className="text-slate-400 text-sm">
              {mode === 'login' ? "Don't have an account?" : "Already have an account?"}
              {' '}
              <button 
                onClick={toggleMode}
                className="text-blue-400 hover:text-blue-300 font-medium hover:underline focus:outline-none"
              >
                {mode === 'login' ? 'Sign up' : 'Log in'}
              </button>
            </p>
          </div>

        </div>
      </div>
    </div>
  );
};
