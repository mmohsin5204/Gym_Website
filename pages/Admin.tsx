import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { Plus, Trash2, Edit2, Save, X } from 'lucide-react';
import { Product } from '../types';

const Admin: React.FC = () => {
  const { products, setProducts, user } = useStore();
  const [editingId, setEditingId] = useState<number | null>(null);
  const [newProduct, setNewProduct] = useState<Partial<Product>>({
    name: '', category: 'supplements', price: 0, image: 'https://picsum.photos/400/400', description: '', options: []
  });

  if (!user || user.role !== 'admin') {
    return <div className="min-h-screen bg-brand-black flex items-center justify-center text-white">Access Denied. Admin only.</div>;
  }

  const handleDelete = (id: number) => {
    if (window.confirm("Are you sure?")) {
      setProducts(prev => prev.filter(p => p.id !== id));
    }
  };

  const handleAdd = () => {
    if (newProduct.name && newProduct.price) {
      const p: Product = {
        id: Date.now(),
        name: newProduct.name,
        category: newProduct.category as any,
        price: Number(newProduct.price),
        image: newProduct.image!,
        description: newProduct.description || '',
        rating: 0,
        reviews: 0,
        options: newProduct.options
      };
      setProducts(prev => [...prev, p]);
      setNewProduct({ name: '', category: 'supplements', price: 0, image: 'https://picsum.photos/400/400', description: '', options: [] });
    }
  };

  return (
    <div className="min-h-screen bg-brand-black pt-8 pb-24">
       <div className="max-w-7xl mx-auto px-4">
         <div className="flex justify-between items-center mb-8">
            <h1 className="text-3xl font-bold text-white">Admin Dashboard</h1>
            <span className="bg-brand-blue text-white px-3 py-1 rounded text-sm">Logged in as {user.name}</span>
         </div>

         {/* Add Product Form */}
         <div className="bg-gray-900 p-6 rounded-xl border border-gray-800 mb-12">
            <h2 className="text-xl font-bold text-white mb-4 flex items-center"><Plus className="mr-2" /> Add New Product</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <input 
                className="bg-brand-dark p-2 rounded text-white border border-gray-700" 
                placeholder="Product Name" 
                value={newProduct.name} 
                onChange={e => setNewProduct({...newProduct, name: e.target.value})} 
              />
              <select 
                className="bg-brand-dark p-2 rounded text-white border border-gray-700"
                value={newProduct.category}
                onChange={e => setNewProduct({...newProduct, category: e.target.value as any})}
              >
                <option value="supplements">Supplements</option>
                <option value="apparel">Apparel</option>
                <option value="equipment">Equipment</option>
              </select>
              <input 
                type="number"
                className="bg-brand-dark p-2 rounded text-white border border-gray-700" 
                placeholder="Price" 
                value={newProduct.price || ''} 
                onChange={e => setNewProduct({...newProduct, price: parseFloat(e.target.value)})} 
              />
              <button onClick={handleAdd} className="bg-green-600 text-white rounded font-bold hover:bg-green-500">Add Product</button>
            </div>
         </div>

         {/* Products Table */}
         <div className="bg-gray-900 rounded-xl border border-gray-800 overflow-hidden">
           <div className="overflow-x-auto">
             <table className="w-full text-left">
               <thead className="bg-gray-800 text-gray-400 text-sm uppercase">
                 <tr>
                   <th className="p-4">ID</th>
                   <th className="p-4">Image</th>
                   <th className="p-4">Name</th>
                   <th className="p-4">Category</th>
                   <th className="p-4">Price</th>
                   <th className="p-4 text-right">Actions</th>
                 </tr>
               </thead>
               <tbody className="divide-y divide-gray-800">
                 {products.map(p => (
                   <tr key={p.id} className="hover:bg-gray-800/50">
                     <td className="p-4 text-gray-500">#{p.id}</td>
                     <td className="p-4">
                       <img src={p.image} className="w-10 h-10 rounded object-cover" alt="" />
                     </td>
                     <td className="p-4 text-white font-medium">{p.name}</td>
                     <td className="p-4 text-gray-400 capitalize">{p.category}</td>
                     <td className="p-4 text-brand-orange font-bold">${p.price}</td>
                     <td className="p-4 text-right space-x-2">
                       <button className="text-brand-blue hover:text-white"><Edit2 className="h-4 w-4" /></button>
                       <button onClick={() => handleDelete(p.id)} className="text-red-500 hover:text-red-400"><Trash2 className="h-4 w-4" /></button>
                     </td>
                   </tr>
                 ))}
               </tbody>
             </table>
           </div>
         </div>
       </div>
    </div>
  );
};

export default Admin;