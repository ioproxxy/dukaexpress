
import React, { useState } from 'react';
import type { Product, Sale, SaleItem } from '../types';

interface SalesProps {
  products: Product[];
  sales: Sale[];
  onAddSale: (items: Omit<SaleItem, 'price'>[]) => void;
}

const Sales: React.FC<SalesProps> = ({ products, sales, onAddSale }) => {
  const [currentSaleItems, setCurrentSaleItems] = useState<Omit<SaleItem, 'price'>[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<string>(products.length > 0 ? products[0].id : '');
  const [quantity, setQuantity] = useState<number>(1);

  const handleAddItem = () => {
    if (!selectedProduct || quantity <= 0) return;
    
    const product = products.find(p => p.id === selectedProduct);
    if (!product || product.stock < quantity) {
        alert("Not enough stock for this item.");
        return;
    }

    const existingItemIndex = currentSaleItems.findIndex(item => item.productId === selectedProduct);

    if (existingItemIndex > -1) {
      const updatedItems = [...currentSaleItems];
      updatedItems[existingItemIndex].quantity += quantity;
      setCurrentSaleItems(updatedItems);
    } else {
      setCurrentSaleItems([...currentSaleItems, { productId: selectedProduct, quantity }]);
    }
    setQuantity(1);
  };

  const handleFinalizeSale = () => {
    if (currentSaleItems.length === 0) return;
    onAddSale(currentSaleItems);
    setCurrentSaleItems([]);
  };
  
  const getSaleTotal = () => {
    return currentSaleItems.reduce((total, item) => {
        const product = products.find(p => p.id === item.productId);
        return total + (product ? product.price * item.quantity : 0);
    }, 0);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-1 bg-surface p-6 rounded-lg shadow-md h-fit">
        <h2 className="text-xl font-semibold mb-4">New Sale</h2>
        <div className="space-y-4">
          <div>
            <label htmlFor="product" className="block text-sm font-medium text-muted">Product</label>
            <select id="product" value={selectedProduct} onChange={e => setSelectedProduct(e.target.value)} className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm rounded-md">
              {products.map(p => <option key={p.id} value={p.id}>{p.name} (Stock: {p.stock})</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="quantity" className="block text-sm font-medium text-muted">Quantity</label>
            <input type="number" id="quantity" value={quantity} onChange={e => setQuantity(Number(e.target.value))} min="1" className="mt-1 focus:ring-primary focus:border-primary block w-full shadow-sm sm:text-sm border-gray-300 rounded-md" />
          </div>
          <button onClick={handleAddItem} className="w-full bg-secondary text-white py-2 px-4 rounded-md hover:bg-green-600 transition-colors">Add Item</button>
        </div>
        <div className="mt-6">
          <h3 className="text-lg font-medium">Current Order</h3>
          <ul className="mt-2 space-y-2 max-h-40 overflow-y-auto">
            {currentSaleItems.map((item, index) => {
              const product = products.find(p => p.id === item.productId);
              return (
                <li key={index} className="flex justify-between items-center text-sm">
                  <span>{product?.name} x {item.quantity}</span>
                  <span>${product ? (product.price * item.quantity).toFixed(2) : '0.00'}</span>
                </li>
              );
            })}
          </ul>
           <div className="mt-4 pt-4 border-t font-bold flex justify-between">
              <span>Total:</span>
              <span>${getSaleTotal().toFixed(2)}</span>
           </div>
          <button onClick={handleFinalizeSale} disabled={currentSaleItems.length === 0} className="mt-4 w-full bg-primary text-white py-2 px-4 rounded-md hover:bg-primary-hover transition-colors disabled:bg-gray-400">Finalize Sale</button>
        </div>
      </div>
      <div className="lg:col-span-2 bg-surface p-6 rounded-lg shadow-md">
        <h2 className="text-xl font-semibold mb-4">Recent Sales</h2>
        
        {/* Mobile View: Card List */}
        <div className="space-y-4 md:hidden">
            {sales.slice().reverse().map(sale => {
                const saleItemsString = sale.items.map(item => {
                        const product = products.find(p => p.id === item.productId);
                        return `${product ? product.name : 'Unknown'} (x${item.quantity})`;
                    }).join(', ');
                return (
                    <div key={sale.id} className="bg-white p-4 rounded-lg shadow border border-gray-200">
                        <div className="flex justify-between items-start">
                            <div>
                                <p className="text-sm text-gray-500">{sale.timestamp.toLocaleString()}</p>
                                <p className="text-sm text-text mt-2">{saleItemsString}</p>
                            </div>
                            <p className="text-lg font-bold text-primary">${sale.total.toFixed(2)}</p>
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
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-muted uppercase tracking-wider">Date</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-muted uppercase tracking-wider">Items</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-muted uppercase tracking-wider">Total</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {sales.slice().reverse().map(sale => (
                <tr key={sale.id}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{sale.timestamp.toLocaleString()}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-text">
                    {sale.items.map(item => {
                        const product = products.find(p => p.id === item.productId);
                        return `${product ? product.name : 'Unknown'} (x${item.quantity})`;
                    }).join(', ')}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-text">${sale.total.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Sales;
