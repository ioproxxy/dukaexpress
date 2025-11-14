
import React from 'react';

interface StatCardProps {
  title: string;
  value: string;
  icon: React.ReactNode;
  colorClass?: string;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, icon, colorClass = "text-primary" }) => {
  return (
    <div className="bg-surface p-6 rounded-lg shadow-md flex items-center space-x-4">
      <div className={`p-3 rounded-full bg-primary-light ${colorClass}`}>
        {icon}
      </div>
      <div>
        <p className="text-sm font-medium text-muted">{title}</p>
        <p className="text-2xl font-bold text-text">{value}</p>
      </div>
    </div>
  );
};

export default StatCard;
