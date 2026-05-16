import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { Star, ShoppingCart, Truck, ShieldCheck } from 'lucide-react';

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { products, addToCart } = useStore();
  
  const product = products.find(p => p.id === Number(id));
  const [selectedOption, setSelectedOption] = useState<string>(product?.options?.[0] || '');
  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return <div className="min-h-screen flex items-center justify-center text-white">Product not found.</div>;
  }

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedOption || undefined);
  };

  return (
    <div className="bg-brand-black min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Image */}
          <div className="space-y-4">
             <div className="aspect-square bg-gray-900 rounded-2xl overflow-hidden border border-gray-800">
                <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
             </div>
          </div>

          {/* Details */}
          <div className="flex flex-col">
            <h1 className="text-3xl md:text-4xl font-extrabold text-white mb-4">{product.name}</h1>
            
            <div className="flex items-center space-x-4 mb-6">
              <span className="text-3xl font-bold text-brand-orange">${product.price}</span>
              <div className="flex items-center text-yellow-500">
                <Star className="h-5 w-5 fill-current" />
                <span className="ml-1 text-white font-medium">{product.rating}</span>
                <span className="ml-1 text-gray-500">({product.reviews} reviews)</span>
              </div>
            </div>

            <p className="text-gray-300 leading-relaxed mb-8 border-b border-gray-800 pb-8">
              {product.description}
            </p>

            {/* Options */}
            {product.options && (
              <div className="mb-8">
                <h3 className="text-white font-bold mb-3 uppercase text-sm tracking-wide">Select Option</h3>
                <div className="flex flex-wrap gap-3">
                  {product.options.map(opt => (
                    <button
                      key={opt}
                      onClick={() => setSelectedOption(opt)}
                      className={`px-4 py-2 rounded-lg border font-medium transition-all ${selectedOption === opt ? 'border-brand-orange bg-brand-orange/10 text-brand-orange' : 'border-gray-700 text-gray-400 hover:border-gray-500'}`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity */}
            <div className="mb-8">
               <h3 className="text-white font-bold mb-3 uppercase text-sm tracking-wide">Quantity</h3>
               <div className="flex items-center space-x-4 bg-gray-900 w-max p-2 rounded-lg border border-gray-800">
                  <button 
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-3 py-1 text-gray-400 hover:text-white font-bold text-xl"
                  >-</button>
                  <span className="text-white font-bold w-8 text-center">{quantity}</span>
                  <button 
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-3 py-1 text-gray-400 hover:text-white font-bold text-xl"
                  >+</button>
               </div>
            </div>

            {/* Actions */}
            <div className="flex gap-4 mt-auto">
              <button 
                onClick={handleAddToCart}
                className="flex-1 bg-brand-orange text-white py-4 rounded-xl font-bold uppercase tracking-wide hover:bg-orange-600 transition-colors flex items-center justify-center space-x-2"
              >
                <ShoppingCart className="h-5 w-5" />
                <span>Add to Cart</span>
              </button>
            </div>

            {/* Guarantees */}
            <div className="grid grid-cols-2 gap-4 mt-8 pt-8 border-t border-gray-800">
               <div className="flex items-center space-x-3 text-sm text-gray-400">
                  <Truck className="h-5 w-5 text-brand-blue" />
                  <span>Free shipping over $50</span>
               </div>
               <div className="flex items-center space-x-3 text-sm text-gray-400">
                  <ShieldCheck className="h-5 w-5 text-brand-blue" />
                  <span>30-Day Money Back</span>
               </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;