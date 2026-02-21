'use client';

import { useState, useEffect } from 'react';
import DarkModeToggle from '@/components/DarkModeToggle';
import KPICard from '@/components/KPICard';
import CostTracker from '@/components/CostTracker';
import TaskMonitor from '@/components/TaskMonitor';
import DeploysLog from '@/components/DeploysLog';
import AgentHealth from '@/components/AgentHealth';
import { Users, DollarSign, Activity, Percent, TrendingUp, CheckCircle2, Clock } from 'lucide-react';

export default function Home() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <div className="min-h-screen bg-white dark:bg-slate-950" />;
  }

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 transition-colors">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-950/95 backdrop-blur supports-[backdrop-filter]:bg-white/60 dark:supports-[backdrop-filter]:bg-slate-950/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              OpenClaw Dashboard
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
              Real-time monitoring & insights
            </p>
          </div>
          <DarkModeToggle />
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* KPI Grid */}
        <section>
          <h2 className="text-lg sm:text-xl font-bold mb-4">Key Performance Indicators</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            <KPICard
              title="Active Users"
              value="2,847"
              unit="users"
              trend={12}
              icon={<Users size={32} />}
            />
            <KPICard
              title="Revenue"
              value="$48,230"
              unit="this month"
              trend={8}
              icon={<DollarSign size={32} />}
            />
            <KPICard
              title="Sessions"
              value="18,429"
              unit="today"
              trend={-3}
              icon={<Activity size={32} />}
            />
            <KPICard
              title="Conversion Rate"
              value="3.24%"
              trend={2}
              icon={<Percent size={32} />}
            />
            <KPICard
              title="CPA"
              value="$14.50"
              unit="per acquisition"
              trend={-5}
              icon={<TrendingUp size={32} />}
            />
            <KPICard
              title="Deploy Success"
              value="96.8%"
              trend={1}
              icon={<CheckCircle2 size={32} />}
            />
          </div>
        </section>

        {/* Cost Tracker & Task Monitor */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
          <div>
            <h2 className="text-lg sm:text-xl font-bold mb-4">Cost Management</h2>
            <CostTracker />
          </div>
          <div>
            <h2 className="text-lg sm:text-xl font-bold mb-4">Task Status</h2>
            <TaskMonitor />
          </div>
        </section>

        {/* Deploys Log & Agent Health */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
          <div>
            <h2 className="text-lg sm:text-xl font-bold mb-4">Deployment History</h2>
            <DeploysLog />
          </div>
          <div>
            <h2 className="text-lg sm:text-xl font-bold mb-4">System Health</h2>
            <AgentHealth />
          </div>
        </section>

        {/* Footer */}
        <footer className="pt-8 mt-8 border-t border-slate-200 dark:border-slate-800">
          <div className="flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 dark:text-slate-400 gap-4">
            <p>OpenClaw PWA Dashboard v1.0.0</p>
            <p>Last updated: {new Date().toLocaleTimeString()}</p>
            <p>© 2024 OpenClaw. All rights reserved.</p>
          </div>
        </footer>
      </main>
    </div>
  );
}
