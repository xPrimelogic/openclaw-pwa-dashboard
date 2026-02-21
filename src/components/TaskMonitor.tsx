'use client';

import { AlertCircle, CheckCircle2 } from 'lucide-react';

interface Task {
  id: string;
  name: string;
  status: 'stalled' | 'orphan' | 'running';
  duration: number;
}

export default function TaskMonitor() {
  const mockTasks: Task[] = [
    { id: '1', name: 'Deploy OpenClaw v2.1.0', status: 'running', duration: 45 },
    { id: '2', name: 'Backup Database', status: 'running', duration: 120 },
  ];

  const stalledTasks = mockTasks.filter(t => t.status === 'stalled');
  const orphanTasks = mockTasks.filter(t => t.status === 'orphan');

  return (
    <div className="bg-white dark:bg-slate-900 rounded-lg p-6 border border-slate-200 dark:border-slate-800 slide-in-up">
      <h3 className="text-lg font-semibold mb-4">Task Monitor</h3>

      <div className="space-y-2">
        <div className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-950 rounded">
          <div className="flex items-center gap-2">
            <CheckCircle2 size={18} className="text-green-600" />
            <span className="text-sm">Active Tasks</span>
          </div>
          <span className="font-bold text-green-600">{mockTasks.length}</span>
        </div>

        {stalledTasks.length > 0 && (
          <div className="flex items-center justify-between p-3 bg-amber-50 dark:bg-amber-950 rounded">
            <div className="flex items-center gap-2">
              <AlertCircle size={18} className="text-amber-600" />
              <span className="text-sm">Stalled Tasks</span>
            </div>
            <span className="font-bold text-amber-600">{stalledTasks.length}</span>
          </div>
        )}

        {orphanTasks.length > 0 && (
          <div className="flex items-center justify-between p-3 bg-red-50 dark:bg-red-950 rounded">
            <div className="flex items-center gap-2">
              <AlertCircle size={18} className="text-red-600" />
              <span className="text-sm">Orphan Tasks</span>
            </div>
            <span className="font-bold text-red-600">{orphanTasks.length}</span>
          </div>
        )}

        <div className="mt-4 pt-4 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs text-slate-600 dark:text-slate-400 mb-3">Running Tasks:</p>
          {mockTasks.map(task => (
            <div key={task.id} className="text-xs py-2 px-3 bg-slate-50 dark:bg-slate-800 rounded mb-2">
              <div className="flex justify-between">
                <span className="font-medium">{task.name}</span>
                <span className="text-slate-500">+{task.duration}s</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
