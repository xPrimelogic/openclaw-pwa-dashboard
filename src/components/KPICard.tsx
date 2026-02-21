import { ReactNode } from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface KPICardProps {
  title: string;
  value: string | number;
  unit?: string;
  trend?: number;
  icon: ReactNode;
  className?: string;
}

export default function KPICard({
  title,
  value,
  unit,
  trend,
  icon,
  className = '',
}: KPICardProps) {
  const isPositive = trend && trend > 0;

  return (
    <div className={`bg-white dark:bg-slate-900 rounded-lg p-6 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-shadow ${className} slide-in-up`}>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-slate-600 dark:text-slate-400 mb-2">
            {title}
          </p>
          <div className="flex items-end gap-2">
            <p className="text-2xl md:text-3xl font-bold text-slate-950 dark:text-white">
              {value}
            </p>
            {unit && <p className="text-sm text-slate-500 dark:text-slate-400 mb-1">{unit}</p>}
          </div>
          {trend !== undefined && (
            <div className={`mt-2 flex items-center gap-1 text-sm font-semibold ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
              {isPositive ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
              {Math.abs(trend)}%
            </div>
          )}
        </div>
        <div className="text-slate-400 dark:text-slate-600">
          {icon}
        </div>
      </div>
    </div>
  );
}
