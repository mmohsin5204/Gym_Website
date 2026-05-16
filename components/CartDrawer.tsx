import React from 'react';
import { X, Trash2, Plus, Minus } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { Link } from 'react-router-dom';

const CartDrawer: React.FC = () => {
  const { cart, isCartOpen, setIsCartOpen, removeFromCart, updateCartQuantity } = useStore();

  if (!isCartOpen) return null;

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <div className="fixed inset-0 z-[60] overflow-hidden">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity" onClick={() => setIsCartOpen(false)} />
      
      <div className="absolute inset-y-0 right-0 max-w-md w-full flex">
        <div className="h-full w-full bg-brand-dark shadow-2xl flex flex-col border-l border-gray-800">
          
          <div className="flex items-center justify-between p-6 border-b border-gray-800">
            <h2 className="text-xl font-bold text-white uppercase tracking-wide">Your Cart</h2>
            <button onClick={() => setIsCartOpen(false)} className="text-gray-400 hover:text-white transition-colors">
              <X className="h-6 w-6" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {cart.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-gray-500 mb-4">Your cart is empty.</p>
                <button onClick={() => setIsCartOpen(false)} className="text-brand-orange hover:underline font-semibold">Start Shopping</button>
              </div>
            ) : (
              cart.map((item) => (
                <div key={`${item.id}-${item.selectedOption}`} className="flex space-x-4 bg-gray-900/50 p-4 rounded-lg border border-gray-800">
                  <div className="h-20 w-20 flex-shrink-0 overflow-hidden rounded-md border border-gray-700">
                    <img src={item.image} alt={item.name} className="h-full w-full object-cover object-center" />
                  </div>

                  <div className="flex-1 flex flex-col">
                    <div className="flex justify-between">
                      <h3 className="text-white font-medium">
                        <Link to={`/product/${item.id}`} onClick={() => setIsCartOpen(false)}>{item.name}</Link>
                      </h3>
                      <p className="text-brand-orange font-bold">${(item.price * item.quantity).toFixed(2)}</p>
                    </div>
                    {item.selectedOption && <p className="text-sm text-gray-500 mt-1">Option: {item.selectedOption}</p>}
                    
                    <div className="flex items-center justify-between mt-auto pt-4">
                      <div className="flex items-center space-x-2 bg-gray-800 rounded-lg p-1">
                        <button 
                          onClick={() => updateCartQuantity(item.id, item.quantity - 1, item.selectedOption)}
                          className="p-1 hover:bg-gray-700 rounded text-gray-400 hover:text-white"
                        >
                          <Minus className="h-4 w-4" />
                        </button>
                        <span className="text-sm font-semibold w-6 text-center">{item.quantity}</span>
                        <button 
                          onClick={() => updateCartQuantity(item.id, item.quantity + 1, item.selectedOption)}
                          className="p-1 hover:bg-gray-700 rounded text-gray-400 hover:text-white"
                        >
                          <Plus className="h-4 w-4" />
                        </button>
                      </div>
                      <button 
                        onClick={() => removeFromCart(item.id, item.selectedOption)}
                        className="text-gray-500 hover:text-red-500 transition-colors"
                      >
                        <Trash2 className="h-5 w-5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {cart.length > 0 && (
            <div className="border-t border-gray-800 p-6 space-y-4">
              <div className="flex justify-between text-base font-medium text-white">
                <p>Subtotal</p>
                <p>${subtotal.toFixed(2)}</p>
              </div>
              <p className="text-xs text-gray-500">Shipping and taxes calculated at checkout.</p>
              <button className="w-full bg-brand-orange text-white py-4 rounded-lg font-bold uppercase tracking-widest hover:bg-orange-600 transition-colors shadow-lg shadow-orange-900/20">
                Checkout
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CartDrawer;