
import React, { useState } from 'react';
import type { Debt } from '../types';

interface DebtsProps {
  debts: Debt[];
  onAddDebt: (debt: Omit<Debt, 'id' | 'paid'>) => void;
  onUpdateDebt: (debtId: string, paid: boolean) => void;
}

const Debts: React.FC<DebtsProps> = ({ debts, onAddDebt, onUpdateDebt }) => {
  const [newDebt, setNewDebt] = useState({
    type: 'receivable' as 'receivable' | 'payable',
    partyName: '',
    amount: 0,
    dueDate: new Date().toISOString().split('T')[0],
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setNewDebt(prev => ({ ...prev, [name]: name === 'amount' ? Number(value) : value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newDebt.partyName && newDebt.amount > 0) {
      onAddDebt({ ...newDebt, dueDate: new Date(newDebt.dueDate) });
      setNewDebt({ type: 'receivable', partyName: '', amount: 0, dueDate: new Date().toISOString().split('T')[0] });
    }
  };

  const renderDebtList = (debtType: 'receivable' | 'payable', title: string) => (
    <div className="bg-surface p-6 rounded-lg shadow-md">
      <h2 className="text-xl font-semibold mb-4">{title}</h2>
      <ul className="space-y-3">
        {debts.filter(d => d.type === debtType).map(debt => (
          <li key={debt.id} className={`p-4 rounded-lg flex justify-between items-center ${debt.paid ? 'bg-green-50' : 'bg-red-50'}`}>
            <div>
              <p className="font-semibold text-text">{debt.partyName} - ${debt.amount.toFixed(2)}</p>
              <p className="text-sm text-muted">Due: {debt.dueDate.toLocaleDateString()}</p>
            </div>
            <label className="flex items-center space-x-3 cursor-pointer p-2 -m-2">
              <span className="text-sm font-medium">{debt.paid ? 'Paid' : 'Unpaid'}</span>
              <input type="checkbox" checked={debt.paid} onChange={e => onUpdateDebt(debt.id, e.target.checked)} className="h-5 w-5 rounded border-gray-300 text-primary focus:ring-primary"/>
            </label>
          </li>
        ))}
      </ul>
    </div>
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-1 bg-surface p-6 rounded-lg shadow-md h-fit">
        <h2 className="text-xl font-semibold mb-4">Add New Debt</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="type" className="block text-sm font-medium text-muted">Debt Type</label>
            <select name="type" id="type" value={newDebt.type} onChange={handleInputChange} className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm rounded-md">
              <option value="receivable">Owed to me</option>
              <option value="payable">I owe</option>
            </select>
          </div>
          <div>
            <label htmlFor="partyName" className="block text-sm font-medium text-muted">Name</label>
            <input type="text" name="partyName" id="partyName" value={newDebt.partyName} onChange={handleInputChange} required className="mt-1 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md"/>
          </div>
          <div>
            <label htmlFor="amount" className="block text-sm font-medium text-muted">Amount ($)</label>
            <input type="number" name="amount" id="amount" value={newDebt.amount} onChange={handleInputChange} min="0.01" step="0.01" required className="mt-1 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md"/>
          </div>
          <div>
            <label htmlFor="dueDate" className="block text-sm font-medium text-muted">Due Date</label>
            <input type="date" name="dueDate" id="dueDate" value={newDebt.dueDate} onChange={handleInputChange} required className="mt-1 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md"/>
          </div>
          <button type="submit" className="w-full bg-primary text-white py-2 px-4 rounded-md hover:bg-primary-hover transition-colors">Add Debt</button>
        </form>
      </div>
      <div className="lg:col-span-2 grid grid-cols-1 gap-6">
        {renderDebtList('receivable', 'Money Owed to Us')}
        {renderDebtList('payable', 'Money We Owe')}
      </div>
    </div>
  );
};

export default Debts;
