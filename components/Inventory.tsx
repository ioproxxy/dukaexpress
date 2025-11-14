
import React, { useState } from 'react';
import type { Product } from '../types';

interface InventoryProps {
  products: Product[];
  onAddProduct: (product: Omit<Product, 'id'>) => void;
}

const Inventory: React.FC<InventoryProps> = ({ products, onAddProduct }) => {
  const [newProduct, setNewProduct] = useState({ name: '', stock: 0, price: 0, lowStockThreshold: 10 });
  
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setNewProduct(prev => ({ ...prev, [name]: name === 'name' ? value : Number(value) }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newProduct.name && newProduct.price > 0 && newProduct.stock >= 0) {
      onAddProduct(newProduct);
      setNewProduct({ name: '', stock: 0, price: 0, lowStockThreshold: 10 });
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-1 bg-surface p-6 rounded-lg shadow-md h-fit">
        <h2 className="text-xl font-semibold mb-4">Add New Product</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-muted">Product Name</label>
            <input type="text" name="name" id="name" value={newProduct.name} onChange={handleInputChange} required className="mt-1 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md" />
          </div>
          <div>
            <label htmlFor="stock" className="block text-sm font-medium text-muted">Initial Stock</label>
            <input type="number" name="stock" id="stock" value={newProduct.stock} onChange={handleInputChange} min="0" required className="mt-1 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md" />
          </div>
          <div>
            <label htmlFor="price" className="block text-sm font-medium text-muted">Price ($)</label>
            <input type="number" name="price" id="price" value={newProduct.price} onChange={handleInputChange} min="0" step="0.01" required className="mt-1 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md" />
          </div>
           <div>
            <label htmlFor="lowStockThreshold" className="block text-sm font-medium text-muted">Low Stock Alert Level</label>
            <input type="number" name="lowStockThreshold" id="lowStockThreshold" value={newProduct.lowStockThreshold} onChange={handleInputChange} min="0" required className="mt-1 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md" />
          </div>
          <button type="submit" className="w-full bg-primary text-white py-2 px-4 rounded-md hover:bg-primary-hover transition-colors">Add Product</button>
        </form>
      </div>

      <div className="lg:col-span-2 bg-surface p-6 rounded-lg shadow-md">
        <h2 className="text-xl font-semibold mb-4">Current Inventory</h2>

        {/* Mobile View: Card List */}
        <div className="space-y-3 md:hidden">
            {products.map(product => {
                const isLowStock = product.stock <= product.lowStockThreshold;
                return (
                    <div key={product.id} className={`bg-white p-4 rounded-lg shadow border-l-4 ${isLowStock ? 'border-red-500' : 'border-green-500'}`}>
                        <div className="flex justify-between items-center">
                            <p className="text-md font-semibold text-text">{product.name}</p>
                             {isLowStock ? (
                                <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-red-100 text-red-800">Low Stock</span>
                                ) : (
                                <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">In Stock</span>
                            )}
                        </div>
                        <div className="flex justify-between items-center mt-2 text-sm text-gray-500">
                           <span>Stock: <span className="font-medium text-text">{product.stock}</span></span>
                           <span>Price: <span className="font-medium text-text">${product.price.toFixed(2)}</span></span>
                        </div>
                    </div>
                );
            })}
        </div>

        {/* Desktop View: Table */}
        <div className="hidden md:block overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-muted uppercase tracking-wider">Product Name</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-muted uppercase tracking-wider">Stock Level</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-muted uppercase tracking-wider">Price</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-muted uppercase tracking-wider">Status</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {products.map(product => (
                <tr key={product.id}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-text">{product.name}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{product.stock}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">${product.price.toFixed(2)}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    {product.stock <= product.lowStockThreshold ? (
                      <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-red-100 text-red-800">Low Stock</span>
                    ) : (
                      <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">In Stock</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Inventory;
