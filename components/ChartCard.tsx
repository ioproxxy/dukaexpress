
import React from 'react';

interface ChartCardProps {
  title: string;
  children: React.ReactNode;
}

const ChartCard: React.FC<ChartCardProps> = ({ title, children }) => {
  return (
    <div className="bg-surface p-4 md:p-6 rounded-lg shadow-md">
      <h3 className="text-lg font-semibold text-text mb-4">{title}</h3>
      {children}
    </div>
  );
};

export default ChartCard;
