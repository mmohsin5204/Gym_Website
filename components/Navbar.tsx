import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { ShoppingCart, Menu, X, User, Dumbbell } from 'lucide-react';
import { useStore } from '../context/StoreContext';

const Navbar: React.FC = () => {
  const { cart, user, logout, setIsCartOpen } = useStore();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  const isActive = (path: string) => location.pathname === path ? 'text-brand-orange' : 'text-gray-300 hover:text-white';

  return (
    <nav className="sticky top-0 z-50 bg-brand-black/95 backdrop-blur-sm border-b border-gray-800 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="bg-brand-orange p-2 rounded-lg transform group-hover:rotate-12 transition-transform duration-300">
              <Dumbbell className="h-6 w-6 text-white" />
            </div>
            <span className="text-2xl font-extrabold tracking-tighter text-white">IRON<span className="text-brand-orange">FORGE</span></span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex space-x-8 items-center">
            <Link to="/" className={`${isActive('/')} text-sm font-semibold uppercase tracking-wide transition-colors`}>Home</Link>
            <Link to="/shop" className={`${isActive('/shop')} text-sm font-semibold uppercase tracking-wide transition-colors`}>Shop</Link>
            <Link to="/trainers" className={`${isActive('/trainers')} text-sm font-semibold uppercase tracking-wide transition-colors`}>Trainers</Link>
            <Link to="/blog" className={`${isActive('/blog')} text-sm font-semibold uppercase tracking-wide transition-colors`}>Blog</Link>
            
            {user?.role === 'admin' && (
              <Link to="/admin" className={`${isActive('/admin')} text-sm font-semibold uppercase tracking-wide text-brand-blue`}>Admin</Link>
            )}
          </div>

          {/* Icons */}
          <div className="hidden md:flex items-center space-x-6">
            <button onClick={() => setIsCartOpen(true)} className="relative p-2 text-gray-300 hover:text-brand-orange transition-colors">
              <ShoppingCart className="h-6 w-6" />
              {totalItems > 0 && (
                <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/2 -translate-y-1/2 bg-brand-orange rounded-full">
                  {totalItems}
                </span>
              )}
            </button>

            {user ? (
              <div className="flex items-center space-x-4">
                <span className="text-sm text-gray-400">Hi, {user.name}</span>
                <button onClick={logout} className="text-sm font-semibold text-gray-300 hover:text-white border border-gray-600 px-4 py-2 rounded-full hover:bg-gray-800 transition-all">
                  Logout
                </button>
              </div>
            ) : (
              <Link to="/login" className="flex items-center space-x-2 text-sm font-semibold text-gray-300 hover:text-white">
                <User className="h-5 w-5" />
                <span>Login</span>
              </Link>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-gray-300 hover:text-white p-2"
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-brand-dark border-t border-gray-800">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <Link to="/" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-white hover:bg-gray-800">Home</Link>
            <Link to="/shop" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:text-white hover:bg-gray-800">Shop</Link>
            <Link to="/trainers" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:text-white hover:bg-gray-800">Trainers</Link>
            <Link to="/blog" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:text-white hover:bg-gray-800">Blog</Link>
            {user?.role === 'admin' && (
              <Link to="/admin" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-brand-blue hover:bg-gray-800">Admin Panel</Link>
            )}
            <button onClick={() => { setIsCartOpen(true); setIsMobileMenuOpen(false); }} className="w-full text-left px-3 py-2 text-base font-medium text-gray-300 hover:text-white hover:bg-gray-800">
              Cart ({totalItems})
            </button>
            {user ? (
              <button onClick={() => { logout(); setIsMobileMenuOpen(false); }} className="w-full text-left px-3 py-2 text-base font-medium text-red-400 hover:bg-gray-800">Logout</button>
            ) : (
              <Link to="/login" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-brand-orange hover:bg-gray-800">Login</Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;