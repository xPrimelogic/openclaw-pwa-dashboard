'use client';

import { Activity, Zap } from 'lucide-react';

interface HealthStats {
  activeSessions: number;
  tokenBurn: number;
  avgResponseTime: number;
  cpuUsage: number;
}

export default function AgentHealth() {
  const stats: HealthStats = {
    activeSessions: 12,
    tokenBurn: 2847,
    avgResponseTime: 245,
    cpuUsage: 34,
  };

  return (
    <div className="bg-white dark:bg-slate-900 rounded-lg p-6 border border-slate-200 dark:border-slate-800 slide-in-up">
      <div className="flex items-center gap-2 mb-4">
        <Activity className="text-blue-600" size={24} />
        <h3 className="text-lg font-semibold">Agent Health</h3>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="p-4 bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-950 dark:to-blue-900 rounded">
          <p className="text-xs text-slate-600 dark:text-slate-400">Active Sessions</p>
          <p className="text-2xl font-bold mt-1 text-blue-600">{stats.activeSessions}</p>
        </div>

        <div className="p-4 bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-950 dark:to-purple-900 rounded">
          <div className="flex items-center gap-1">
            <Zap size={16} className="text-purple-600" />
            <p className="text-xs text-slate-600 dark:text-slate-400">Token Burn</p>
          </div>
          <p className="text-2xl font-bold mt-1 text-purple-600">{stats.tokenBurn}</p>
        </div>

        <div className="p-4 bg-gradient-to-br from-green-50 to-green-100 dark:from-green-950 dark:to-green-900 rounded">
          <p className="text-xs text-slate-600 dark:text-slate-400">Avg Response</p>
          <p className="text-2xl font-bold mt-1 text-green-600">{stats.avgResponseTime}ms</p>
        </div>

        <div className="p-4 bg-gradient-to-br from-amber-50 to-amber-100 dark:from-amber-950 dark:to-amber-900 rounded">
          <p className="text-xs text-slate-600 dark:text-slate-400">CPU Usage</p>
          <p className="text-2xl font-bold mt-1 text-amber-600">{stats.cpuUsage}%</p>
        </div>
      </div>

      <div className="mt-4 pt-4 border-t border-slate-200 dark:border-slate-700">
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-sm text-slate-600 dark:text-slate-400">Status</span>
            <span className="px-2 py-1 bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300 rounded text-xs font-semibold">
              ● Healthy
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-slate-600 dark:text-slate-400">Uptime</span>
            <span className="text-sm font-semibold">28d 4h 32m</span>
          </div>
        </div>
      </div>
    </div>
  );
}
