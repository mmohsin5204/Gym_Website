import React from 'react';
import { Dumbbell, Instagram, Twitter, Facebook, Mail, MapPin, Phone } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-black text-gray-300 pt-16 pb-8 border-t border-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="bg-brand-orange p-1 rounded">
                <Dumbbell className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-extrabold text-white">IRON<span className="text-brand-orange">FORGE</span></span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">
              Forging elite bodies and unbreakable minds. Premium equipment, supplements, and apparel for the dedicated athlete.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-brand-orange transition-colors"><Instagram className="h-5 w-5" /></a>
              <a href="#" className="hover:text-brand-orange transition-colors"><Twitter className="h-5 w-5" /></a>
              <a href="#" className="hover:text-brand-orange transition-colors"><Facebook className="h-5 w-5" /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold mb-4 uppercase tracking-wider">Explore</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-brand-orange transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-brand-orange transition-colors">Classes</a></li>
              <li><a href="#" className="hover:text-brand-orange transition-colors">Membership</a></li>
              <li><a href="#" className="hover:text-brand-orange transition-colors">Shop</a></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-white font-bold mb-4 uppercase tracking-wider">Support</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-brand-orange transition-colors">FAQ</a></li>
              <li><a href="#" className="hover:text-brand-orange transition-colors">Shipping & Returns</a></li>
              <li><a href="#" className="hover:text-brand-orange transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-brand-orange transition-colors">Terms of Service</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-bold mb-4 uppercase tracking-wider">Contact</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-brand-orange shrink-0" />
                <span>123 Muscle Ave, Flex City, FC 90210</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-brand-orange shrink-0" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-brand-orange shrink-0" />
                <span>support@ironforge.com</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-900 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-xs text-gray-500">&copy; {new Date().getFullYear()} IronForge Fitness. All rights reserved.</p>
          <div className="flex space-x-4 mt-4 md:mt-0">
             <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" alt="Visa" className="h-6 opacity-50 grayscale hover:grayscale-0 transition-all" />
             <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="Mastercard" className="h-6 opacity-50 grayscale hover:grayscale-0 transition-all" />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;