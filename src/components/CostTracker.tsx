'use client';

import { useEffect, useState } from 'react';
import { DollarSign, AlertCircle } from 'lucide-react';

interface CostData {
  totalCost: number;
  hourly: number;
  daily: number;
  monthly: number;
  lastUpdate: string;
}

export default function CostTracker() {
  const [costs, setCosts] = useState<CostData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadCosts = async () => {
      try {
        const response = await fetch('/api/costs');
        if (response.ok) {
          const data = await response.json();
          setCosts(data);
        }
      } catch (error) {
        console.error('Failed to load costs:', error);
      } finally {
        setLoading(false);
      }
    };

    loadCosts();
    const interval = setInterval(loadCosts, 30000); // Refresh every 30s
    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return (
      <div className="bg-white dark:bg-slate-900 rounded-lg p-6 border border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-2 mb-4">
          <DollarSign className="text-blue-600" size={24} />
          <h3 className="text-lg font-semibold">Real-time Cost Tracker</h3>
        </div>
        <div className="animate-pulse space-y-2">
          <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-1/2"></div>
          <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-3/4"></div>
        </div>
      </div>
    );
  }

  if (!costs) {
    return (
      <div className="bg-white dark:bg-slate-900 rounded-lg p-6 border border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-2 mb-4">
          <AlertCircle className="text-amber-600" size={24} />
          <h3 className="text-lg font-semibold">Cost Data Unavailable</h3>
        </div>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Unable to load cost data from costs-live.json
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-slate-900 rounded-lg p-6 border border-slate-200 dark:border-slate-800 slide-in-up">
      <div className="flex items-center gap-2 mb-4">
        <DollarSign className="text-blue-600" size={24} />
        <h3 className="text-lg font-semibold">Real-time Cost Tracker</h3>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
        <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded">
          <p className="text-xs text-slate-600 dark:text-slate-400">Total Cost</p>
          <p className="text-xl font-bold mt-1">${costs.totalCost.toFixed(2)}</p>
        </div>
        <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded">
          <p className="text-xs text-slate-600 dark:text-slate-400">Hourly</p>
          <p className="text-lg font-bold mt-1">${costs.hourly.toFixed(3)}/h</p>
        </div>
        <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded">
          <p className="text-xs text-slate-600 dark:text-slate-400">Daily</p>
          <p className="text-lg font-bold mt-1">${costs.daily.toFixed(2)}</p>
        </div>
        <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded">
          <p className="text-xs text-slate-600 dark:text-slate-400">Monthly Est.</p>
          <p className="text-lg font-bold mt-1">${costs.monthly.toFixed(2)}</p>
        </div>
      </div>

      <p className="text-xs text-slate-400 dark:text-slate-500">
        Last updated: {new Date(costs.lastUpdate).toLocaleTimeString()}
      </p>
    </div>
  );
}
