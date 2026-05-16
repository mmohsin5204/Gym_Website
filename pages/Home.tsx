import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, Check } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { MEMBERSHIP_PLANS, TESTIMONIALS } from '../constants';

const Home: React.FC = () => {
  const { products } = useStore();
  const featuredProducts = products.slice(0, 4);

  return (
    <div className="bg-brand-black">
      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop" 
            alt="Gym Hero" 
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-black via-brand-black/80 to-transparent" />
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-2xl animate-fade-in-up">
            <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tight mb-6 leading-tight">
              UNLEASH YOUR <span className="text-brand-orange">POTENTIAL</span>
            </h1>
            <p className="text-xl text-gray-300 mb-8 font-light">
              Premium supplements, elite apparel, and professional equipment designed for those who refuse to settle for average.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/shop" className="px-8 py-4 bg-brand-orange text-white text-lg font-bold rounded hover:bg-orange-600 transition-all flex items-center justify-center space-x-2">
                <span>SHOP NOW</span>
                <ArrowRight className="h-5 w-5" />
              </Link>
              <Link to="/trainers" className="px-8 py-4 bg-transparent border-2 border-white text-white text-lg font-bold rounded hover:bg-white hover:text-brand-black transition-all text-center">
                FIND A TRAINER
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-brand-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-white mb-4">TRENDING GEAR</h2>
            <div className="h-1 w-20 bg-brand-orange mx-auto rounded"></div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map((product) => (
              <Link to={`/product/${product.id}`} key={product.id} className="group">
                <div className="bg-gray-900 rounded-xl overflow-hidden shadow-lg border border-gray-800 hover:border-brand-orange transition-all duration-300">
                  <div className="relative aspect-square overflow-hidden">
                    <img 
                      src={product.image} 
                      alt={product.name} 
                      className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                    />
                    {/* Quick Add Overlay */}
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <span className="bg-brand-orange text-white px-4 py-2 rounded-full font-bold text-sm">View Details</span>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-bold text-white mb-2 truncate">{product.name}</h3>
                    <div className="flex items-center justify-between">
                      <p className="text-brand-orange font-bold text-xl">${product.price}</p>
                      <div className="flex items-center space-x-1 text-sm text-gray-400">
                        <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                        <span>{product.rating}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link to="/shop" className="inline-block border-b-2 border-brand-orange text-white hover:text-brand-orange pb-1 transition-colors">
              View All Products
            </Link>
          </div>
        </div>
      </section>

      {/* Membership Plans */}
      <section className="py-20 bg-brand-black relative">
         <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-gray-800 to-transparent" />
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-white mb-4">JOIN THE FORGE</h2>
              <p className="text-gray-400">Choose the plan that fits your ambition.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {MEMBERSHIP_PLANS.map((plan) => (
                <div key={plan.id} className={`relative bg-gray-900 rounded-2xl p-8 border ${plan.recommended ? 'border-brand-orange transform scale-105 shadow-2xl shadow-orange-900/20' : 'border-gray-800'}`}>
                  {plan.recommended && (
                    <div className="absolute top-0 right-0 -mt-4 mr-4 bg-brand-orange text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                      Most Popular
                    </div>
                  )}
                  <h3 className="text-xl font-bold text-white mb-2">{plan.name}</h3>
                  <div className="flex items-baseline mb-8">
                    <span className="text-4xl font-extrabold text-white">${plan.price}</span>
                    <span className="text-gray-500 ml-2">/month</span>
                  </div>
                  <ul className="space-y-4 mb-8">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start">
                        <Check className="h-5 w-5 text-brand-blue mr-3 shrink-0" />
                        <span className="text-gray-300 text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <button className={`w-full py-3 rounded-lg font-bold transition-colors ${plan.recommended ? 'bg-brand-orange text-white hover:bg-orange-600' : 'bg-gray-800 text-white hover:bg-gray-700'}`}>
                    Select Plan
                  </button>
                </div>
              ))}
            </div>
         </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-brand-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
             <h2 className="text-3xl font-bold text-white">SUCCESS STORIES</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {TESTIMONIALS.map((t) => (
              <div key={t.id} className="bg-gray-900 p-8 rounded-2xl flex items-start space-x-6 border border-gray-800">
                <img src={t.image} alt={t.name} className="w-16 h-16 rounded-full object-cover border-2 border-brand-orange" />
                <div>
                  <p className="text-gray-300 italic mb-4">"{t.text}"</p>
                  <h4 className="text-white font-bold">{t.name}</h4>
                  <p className="text-brand-blue text-sm">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;