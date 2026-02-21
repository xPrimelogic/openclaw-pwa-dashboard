'use client';

import { CheckCircle2, XCircle, Clock } from 'lucide-react';

interface Deploy {
  id: string;
  version: string;
  status: 'success' | 'failed' | 'pending';
  timestamp: string;
  duration: number;
  commit: string;
}

export default function DeploysLog() {
  const mockDeploys: Deploy[] = [
    { id: '1', version: 'v2.5.1', status: 'success', timestamp: '2 min ago', duration: 45, commit: 'abc1234' },
    { id: '2', version: 'v2.5.0', status: 'success', timestamp: '1 hour ago', duration: 52, commit: 'def5678' },
    { id: '3', version: 'v2.4.9', status: 'success', timestamp: '3 hours ago', duration: 48, commit: 'ghi9012' },
    { id: '4', version: 'v2.4.8', status: 'failed', timestamp: '6 hours ago', duration: 15, commit: 'jkl3456' },
    { id: '5', version: 'v2.4.7', status: 'success', timestamp: '1 day ago', duration: 51, commit: 'mno7890' },
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'success':
        return <CheckCircle2 size={16} className="text-green-600" />;
      case 'failed':
        return <XCircle size={16} className="text-red-600" />;
      default:
        return <Clock size={16} className="text-amber-600" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'success':
        return 'bg-green-50 dark:bg-green-950 border-green-200 dark:border-green-800';
      case 'failed':
        return 'bg-red-50 dark:bg-red-950 border-red-200 dark:border-red-800';
      default:
        return 'bg-amber-50 dark:bg-amber-950 border-amber-200 dark:border-amber-800';
    }
  };

  const successCount = mockDeploys.filter(d => d.status === 'success').length;
  const successRate = Math.round((successCount / mockDeploys.length) * 100);

  return (
    <div className="bg-white dark:bg-slate-900 rounded-lg p-6 border border-slate-200 dark:border-slate-800 slide-in-up">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold">Recent Deploys</h3>
        <div className="text-right">
          <p className="text-2xl font-bold text-green-600">{successRate}%</p>
          <p className="text-xs text-slate-500">Success Rate</p>
        </div>
      </div>

      <div className="space-y-2 max-h-96 overflow-y-auto">
        {mockDeploys.map(deploy => (
          <div
            key={deploy.id}
            className={`p-3 rounded border ${getStatusColor(deploy.status)} flex items-center justify-between`}
          >
            <div className="flex items-center gap-3 flex-1 min-w-0">
              {getStatusIcon(deploy.status)}
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">{deploy.version}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">{deploy.commit.substring(0, 7)}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-xs font-semibold">{deploy.duration}s</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">{deploy.timestamp}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
