
import React, { useState, useCallback, useMemo } from 'react';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import Sales from './components/Sales';
import Inventory from './components/Inventory';
import Debts from './components/Debts';
import type { Product, Sale, SaleItem, Debt, View } from './types';

// Simple UUID generator
const generateId = () => Math.random().toString(36).substring(2) + Date.now().toString(36);

const initialProducts: Product[] = [
  { id: 'prod1', name: 'Soko Maize Flour', stock: 50, price: 1.5, lowStockThreshold: 10 },
  { id: 'prod2', name: 'Sunlight Soap', stock: 100, price: 0.5, lowStockThreshold: 20 },
  { id: 'prod3', name: 'Kensalt Salt 1kg', stock: 75, price: 0.8, lowStockThreshold: 15 },
  { id: 'prod4', name: 'Broadways Bread', stock: 30, price: 0.6, lowStockThreshold: 5 },
  { id: 'prod5', name: 'Tuzo Milk 500ml', stock: 40, price: 0.7, lowStockThreshold: 10 },
];

const initialSales: Sale[] = [
    { id: 'sale1', items: [{ productId: 'prod4', quantity: 2, price: 0.6 }, { productId: 'prod5', quantity: 1, price: 0.7 }], total: 1.9, timestamp: new Date(new Date().setDate(new Date().getDate() - 2)) },
    { id: 'sale2', items: [{ productId: 'prod1', quantity: 1, price: 1.5 }, { productId: 'prod2', quantity: 3, price: 0.5 }], total: 3.0, timestamp: new Date(new Date().setDate(new Date().getDate() - 1)) },
    { id: 'sale3', items: [{ productId: 'prod3', quantity: 1, price: 0.8 }], total: 0.8, timestamp: new Date() }
];

const initialDebts: Debt[] = [
    { id: 'debt1', type: 'receivable', partyName: 'John Doe', amount: 25.50, dueDate: new Date(new Date().setDate(new Date().getDate() + 5)), paid: false },
    { id: 'debt2', type: 'payable', partyName: 'Main Supplier Inc.', amount: 150.00, dueDate: new Date(new Date().setDate(new Date().getDate() + 10)), paid: false },
    { id: 'debt3', type: 'receivable', partyName: 'Jane Smith', amount: 10.00, dueDate: new Date(new Date().setDate(new Date().getDate() - 2)), paid: true },
];

const App: React.FC = () => {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [sales, setSales] = useState<Sale[]>(initialSales);
  const [debts, setDebts] = useState<Debt[]>(initialDebts);
  const [activeView, setActiveView] = useState<View>('dashboard');

  const handleAddSale = useCallback((items: Omit<SaleItem, 'price'>[]) => {
    const saleItems: SaleItem[] = [];
    let total = 0;

    setProducts(prevProducts => {
      const newProducts = [...prevProducts];
      for (const item of items) {
        const productIndex = newProducts.findIndex(p => p.id === item.productId);
        if (productIndex !== -1) {
          const product = newProducts[productIndex];
          newProducts[productIndex] = { ...product, stock: product.stock - item.quantity };
          saleItems.push({ ...item, price: product.price });
          total += item.quantity * product.price;
        }
      }
      return newProducts;
    });

    setSales(prevSales => [...prevSales, { id: generateId(), items: saleItems, total, timestamp: new Date() }]);
  }, []);

  const handleAddProduct = useCallback((product: Omit<Product, 'id'>) => {
    setProducts(prevProducts => [...prevProducts, { ...product, id: generateId() }]);
  }, []);
  
  const handleAddDebt = useCallback((debt: Omit<Debt, 'id' | 'paid'>) => {
    setDebts(prevDebts => [...prevDebts, { ...debt, id: generateId(), paid: false }]);
  }, []);

  const handleUpdateDebtStatus = useCallback((debtId: string, paid: boolean) => {
    setDebts(prevDebts => prevDebts.map(debt => debt.id === debtId ? { ...debt, paid } : debt));
  }, []);
  
  const renderContent = () => {
    switch(activeView) {
      case 'dashboard':
        return <Dashboard products={products} sales={sales} debts={debts} />;
      case 'sales':
        return <Sales products={products} sales={sales} onAddSale={handleAddSale} />;
      case 'inventory':
        return <Inventory products={products} onAddProduct={handleAddProduct} />;
      case 'debts':
        return <Debts debts={debts} onAddDebt={handleAddDebt} onUpdateDebt={handleUpdateDebtStatus} />;
      default:
        return <Dashboard products={products} sales={sales} debts={debts} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header activeView={activeView} setActiveView={setActiveView} />
      <main className="flex-grow p-4 md:p-6 lg:p-8 pb-24 md:pb-8">
        {renderContent()}
      </main>
    </div>
  );
};

export default App;
