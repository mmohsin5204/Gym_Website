import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { Search, Filter } from 'lucide-react';

const Shop: React.FC = () => {
  const { products } = useStore();
  const [category, setCategory] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredProducts = products.filter(p => {
    const matchesCategory = category === 'all' || p.category === category;
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const categories = ['all', 'supplements', 'apparel', 'equipment', 'accessories'];

  return (
    <div className="bg-brand-black min-h-screen pt-12 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row justify-between items-center mb-12">
          <h1 className="text-4xl font-extrabold text-white mb-6 md:mb-0">SHOP</h1>
          
          <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
            {/* Search */}
            <div className="relative">
              <input 
                type="text" 
                placeholder="Search products..." 
                className="bg-gray-900 text-white pl-10 pr-4 py-3 rounded-lg border border-gray-800 focus:border-brand-orange focus:ring-1 focus:ring-brand-orange outline-none w-full sm:w-64"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <Search className="absolute left-3 top-3.5 h-5 w-5 text-gray-500" />
            </div>

            {/* Filter */}
            <div className="relative group">
              <div className="flex items-center bg-gray-900 border border-gray-800 rounded-lg px-4 py-3 cursor-pointer hover:border-brand-orange transition-colors">
                <Filter className="h-5 w-5 text-gray-400 mr-2" />
                <select 
                  className="bg-transparent text-white outline-none cursor-pointer appearance-none pr-8"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                   {categories.map(c => (
                     <option key={c} value={c} className="bg-gray-900 capitalize">{c}</option>
                   ))}
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Grid */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-20 text-gray-500">
            No products found matching your criteria.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {filteredProducts.map((product) => (
              <Link to={`/product/${product.id}`} key={product.id} className="group flex flex-col h-full bg-gray-900 rounded-xl overflow-hidden border border-gray-800 hover:border-brand-orange hover:shadow-xl hover:shadow-orange-900/10 transition-all duration-300">
                <div className="relative aspect-square overflow-hidden bg-white">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-2 right-2">
                    <span className="bg-brand-black/80 backdrop-blur text-white text-xs font-bold px-2 py-1 rounded uppercase">
                      {product.category}
                    </span>
                  </div>
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-lg font-bold text-white mb-2 line-clamp-2">{product.name}</h3>
                  <div className="mt-auto pt-4 flex items-center justify-between border-t border-gray-800">
                    <span className="text-2xl font-bold text-brand-orange">${product.price}</span>
                    <span className="text-sm font-semibold text-brand-blue hover:underline">View</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Shop;