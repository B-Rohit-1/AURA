import React from "react";

interface KpiCardProps {
  title: string;
  value: string | number;
  change?: string;
  trend?: 'up' | 'down';
}

const KpiCard: React.FC<KpiCardProps> = ({ title, value, change, trend }) => (
  <div className="rounded-lg shadow-card bg-white p-4 flex flex-col gap-2">
    <span className="text-gray-500 text-sm">{title}</span>
    <span className="font-bold text-2xl text-primary">{value}</span>
    {change && trend && (
      <span className={`text-xs font-medium flex items-center gap-1 ${trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
        {trend === 'up' ? '▲' : '▼'} {change}
      </span>
    )}
  </div>
);

export default KpiCard;
