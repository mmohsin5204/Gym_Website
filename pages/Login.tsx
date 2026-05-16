import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { Lock, Mail } from 'lucide-react';

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isAdmin, setIsAdmin] = useState(false);
  const { login } = useStore();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && password) {
      // Mock Login
      login(email, isAdmin ? 'admin' : 'user');
      navigate(isAdmin ? '/admin' : '/');
    }
  };

  return (
    <div className="min-h-screen bg-brand-black flex items-center justify-center px-4">
      <div className="bg-gray-900 p-8 rounded-2xl shadow-2xl border border-gray-800 w-full max-w-md">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-extrabold text-white">Welcome Back</h2>
          <p className="text-gray-400 mt-2">Sign in to your IronForge account</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-2">Email Address</label>
            <div className="relative">
              <input 
                type="email" 
                required 
                className="w-full bg-brand-dark border border-gray-700 rounded-lg py-3 pl-10 text-white focus:border-brand-orange focus:ring-1 focus:ring-brand-orange outline-none"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <Mail className="absolute left-3 top-3.5 h-5 w-5 text-gray-600" />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-400 mb-2">Password</label>
            <div className="relative">
              <input 
                type="password" 
                required 
                className="w-full bg-brand-dark border border-gray-700 rounded-lg py-3 pl-10 text-white focus:border-brand-orange focus:ring-1 focus:ring-brand-orange outline-none"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <Lock className="absolute left-3 top-3.5 h-5 w-5 text-gray-600" />
            </div>
          </div>

          <div className="flex items-center justify-between text-sm">
             <label className="flex items-center text-gray-400 cursor-pointer">
               <input 
                 type="checkbox" 
                 checked={isAdmin} 
                 onChange={(e) => setIsAdmin(e.target.checked)}
                 className="mr-2 rounded bg-gray-800 border-gray-700 text-brand-orange focus:ring-brand-orange" 
               />
               <span>Login as Admin (Demo)</span>
             </label>
             <a href="#" className="text-brand-orange hover:underline">Forgot password?</a>
          </div>

          <button type="submit" className="w-full bg-gradient-to-r from-brand-orange to-red-500 text-white font-bold py-3 rounded-lg hover:shadow-lg transition-all transform hover:-translate-y-0.5">
            Sign In
          </button>
        </form>

        <div className="mt-8 text-center text-sm text-gray-500">
          Don't have an account? <a href="#" className="text-white font-bold hover:underline">Sign up</a>
        </div>
      </div>
    </div>
  );
};

export default Login;