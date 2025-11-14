
import React from 'react';
import type { Product, Sale, Debt } from '../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import ChartCard from './ChartCard';
import StatCard from './StatCard';
import { ArrowUpIcon, ArrowDownIcon, ExclamationTriangleIcon } from './icons/Icons';

interface DashboardProps {
  products: Product[];
  sales: Sale[];
  debts: Debt[];
}

const COLORS = ['#4f46e5', '#10b981', '#f59e0b', '#ef4444', '#3b82f6'];

const Dashboard: React.FC<DashboardProps> = ({ products, sales, debts }) => {
  const dailySalesData = sales.reduce((acc, sale) => {
    const date = sale.timestamp.toLocaleDateString();
    if (!acc[date]) {
      acc[date] = 0;
    }
    acc[date] += sale.total;
    return acc;
  }, {} as Record<string, number>);

  const chartDailySales = Object.keys(dailySalesData).map(date => ({
    name: date,
    Sales: dailySalesData[date],
  })).slice(-7); // Last 7 days

  const productSalesData = sales
    .flatMap(sale => sale.items)
    .reduce((acc, item) => {
      const product = products.find(p => p.id === item.productId);
      if (product) {
        if (!acc[product.name]) {
          acc[product.name] = 0;
        }
        acc[product.name] += item.quantity;
      }
      return acc;
    }, {} as Record<string, number>);

  const chartProductSales = Object.keys(productSalesData).map(name => ({
    name,
    value: productSalesData[name],
  }));

  const totalReceivable = debts
    .filter(d => d.type === 'receivable' && !d.paid)
    .reduce((sum, d) => sum + d.amount, 0);

  const totalPayable = debts
    .filter(d => d.type === 'payable' && !d.paid)
    .reduce((sum, d) => sum + d.amount, 0);

  const lowStockItems = products.filter(p => p.stock <= p.lowStockThreshold).length;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div className="md:col-span-2 lg:col-span-3 grid grid-cols-1 sm:grid-cols-3 gap-6">
          <StatCard title="Outstanding Debt" value={`$${totalReceivable.toFixed(2)}`} icon={<ArrowDownIcon />} />
          <StatCard title="Debt Owed" value={`$${totalPayable.toFixed(2)}`} icon={<ArrowUpIcon />} />
          <StatCard title="Low Stock Items" value={lowStockItems.toString()} icon={<ExclamationTriangleIcon />} colorClass="text-amber-500" />
      </div>

      <ChartCard title="Daily Sales (Last 7 Days)">
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartDailySales}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip formatter={(value: number) => `$${value.toFixed(2)}`} />
            <Legend />
            <Bar dataKey="Sales" fill="#4f46e5" />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>

      <ChartCard title="Items Sold per Product">
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie data={chartProductSales} cx="50%" cy="50%" labelLine={false} outerRadius={80} fill="#8884d8" dataKey="value" nameKey="name" label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}>
              {chartProductSales.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip formatter={(value: number) => `${value} units`} />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </ChartCard>
    </div>
  );
};

export default Dashboard;
