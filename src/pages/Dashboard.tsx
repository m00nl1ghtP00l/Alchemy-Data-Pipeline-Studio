import React, { useState } from 'react';
import { PageHeader } from '../components/layout/PageHeader';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { ConnectSourceModal } from '../components/modals/ConnectSourceModal';
import { NewPipelineModal } from '../components/modals/NewPipelineModal';
import { AnimatedCounter } from '../components/ui/AnimatedCounter';
import { motion } from 'framer-motion';
import { PlusIcon, TrendingUpIcon, DatabaseIcon, ActivityIcon, ClockIcon, CheckCircle2Icon, AlertCircleIcon, PlayCircleIcon } from 'lucide-react';
interface StatCardProps {
  label: string;
  value: string | number;
  change?: string;
  trend?: 'up' | 'down';
  icon: React.ReactNode;
  index: number;
}
function StatCard({
  label,
  value,
  change,
  trend,
  icon,
  index
}: StatCardProps) {
  const isNumeric = typeof value === 'number';
  return <motion.div initial={{
    opacity: 0,
    y: 20
  }} animate={{
    opacity: 1,
    y: 0
  }} transition={{
    duration: 0.4,
    delay: index * 0.1,
    ease: [0.23, 1, 0.32, 1]
  }}>
      <Card className="hover:border-slate-700 transition-colors">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-slate-400 text-sm font-medium mb-2">{label}</p>
            <p className="text-3xl font-bold text-slate-50 mb-2">
              {isNumeric ? <AnimatedCounter value={value as number} /> : value}
            </p>
            {change && <div className="flex items-center gap-1.5">
                <TrendingUpIcon className={`w-4 h-4 ${trend === 'up' ? 'text-emerald-400' : 'text-rose-400'}`} />
                <span className={`text-sm font-medium ${trend === 'up' ? 'text-emerald-400' : 'text-rose-400'}`}>
                  {change}
                </span>
                <span className="text-slate-500 text-sm">vs last week</span>
              </div>}
          </div>
          <motion.div className="w-12 h-12 bg-slate-800 rounded-xl flex items-center justify-center text-cyan-400" whileHover={{
          scale: 1.05
        }} transition={{
          type: 'spring',
          stiffness: 400
        }}>
            {icon}
          </motion.div>
        </div>
      </Card>
    </motion.div>;
}
interface PipelineCardProps {
  name: string;
  source: string;
  status: 'running' | 'paused' | 'error';
  throughput: string;
  lastRun: string;
  index: number;
}
function PipelineCard({
  name,
  source,
  status,
  throughput,
  lastRun,
  index
}: PipelineCardProps & {
  index: number;
}) {
  const statusConfig = {
    running: {
      badge: 'success',
      icon: <PlayCircleIcon className="w-4 h-4" />,
      label: 'Running'
    },
    paused: {
      badge: 'default',
      icon: <ClockIcon className="w-4 h-4" />,
      label: 'Paused'
    },
    error: {
      badge: 'error',
      icon: <AlertCircleIcon className="w-4 h-4" />,
      label: 'Error'
    }
  };
  const config = statusConfig[status];
  return <motion.div initial={{
    opacity: 0,
    x: -20
  }} animate={{
    opacity: 1,
    x: 0
  }} transition={{
    duration: 0.4,
    delay: index * 0.1,
    ease: [0.23, 1, 0.32, 1]
  }}>
      <Card className="hover:border-slate-700 transition-all cursor-pointer group">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <h3 className="text-lg font-semibold text-slate-50 group-hover:text-emerald-400 transition-colors">
                {name}
              </h3>
              <Badge variant={config.badge as any}>
                <span className="flex items-center gap-1.5">
                  {config.icon}
                  {config.label}
                </span>
              </Badge>
            </div>
            <p className="text-slate-400 text-sm font-mono">{source}</p>
          </div>
        </div>

        <div className="flex items-center gap-6 text-sm">
          <div>
            <span className="text-slate-500">Throughput:</span>
            <span className="text-slate-300 font-medium ml-2">
              {throughput}
            </span>
          </div>
          <div>
            <span className="text-slate-500">Last run:</span>
            <span className="text-slate-300 font-medium ml-2">{lastRun}</span>
          </div>
        </div>
      </Card>
    </motion.div>;
}
interface ActivityItemProps {
  type: 'success' | 'error' | 'info';
  message: string;
  time: string;
  index: number;
}
function ActivityItem({
  type,
  message,
  time,
  index
}: ActivityItemProps & {
  index: number;
}) {
  const icons = {
    success: <CheckCircle2Icon className="w-4 h-4 text-emerald-400" />,
    error: <AlertCircleIcon className="w-4 h-4 text-rose-400" />,
    info: <ActivityIcon className="w-4 h-4 text-cyan-400" />
  };
  return <motion.div className="flex items-start gap-3 py-3 border-b border-slate-800 last:border-0" initial={{
    opacity: 0,
    x: 20
  }} animate={{
    opacity: 1,
    x: 0
  }} transition={{
    duration: 0.3,
    delay: index * 0.08,
    ease: [0.23, 1, 0.32, 1]
  }}>
      <div className="mt-0.5">{icons[type]}</div>
      <div className="flex-1">
        <p className="text-slate-300 text-sm">{message}</p>
        <p className="text-slate-500 text-xs mt-1">{time}</p>
      </div>
    </motion.div>;
}
export function Dashboard() {
  const [showConnectSource, setShowConnectSource] = useState(false);
  const [showNewPipeline, setShowNewPipeline] = useState(false);
  const pipelines = [{
    name: 'User Events Stream',
    source: 'kafka://redpanda-prod/events',
    status: 'running' as const,
    throughput: '1.2k/sec',
    lastRun: '2 minutes ago'
  }, {
    name: 'Analytics Data Lake',
    source: 's3://analytics-bucket/raw',
    status: 'running' as const,
    throughput: '850/sec',
    lastRun: '5 minutes ago'
  }, {
    name: 'Transaction Logs',
    source: 'kafka://msk-cluster/transactions',
    status: 'error' as const,
    throughput: '0/sec',
    lastRun: '12 minutes ago'
  }, {
    name: 'Customer Profiles',
    source: 'gcs://customer-data/profiles',
    status: 'paused' as const,
    throughput: '—',
    lastRun: '2 hours ago'
  }];
  const activities = [{
    type: 'success' as const,
    message: 'User Events Stream completed transformation',
    time: '2 minutes ago'
  }, {
    type: 'error' as const,
    message: 'Transaction Logs pipeline failed: connection timeout',
    time: '12 minutes ago'
  }, {
    type: 'success' as const,
    message: 'Analytics Data Lake materialized view updated',
    time: '18 minutes ago'
  }, {
    type: 'info' as const,
    message: 'New data source connected: Azure Event Hubs',
    time: '1 hour ago'
  }, {
    type: 'success' as const,
    message: 'Customer Profiles schema validation passed',
    time: '2 hours ago'
  }];
  return <div className="flex-1 overflow-auto">
      <div className="max-w-7xl mx-auto p-8">
        <PageHeader title="Dashboard" description="Monitor your data pipelines and transformations" actions={<>
              <Button variant="secondary" size="md" onClick={() => setShowConnectSource(true)}>
                <DatabaseIcon className="w-4 h-4" />
                Connect Source
              </Button>
              <Button variant="primary" size="md" onClick={() => setShowNewPipeline(true)}>
                <PlusIcon className="w-4 h-4" />
                New Pipeline
              </Button>
            </>} />

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard label="Active Pipelines" value={12} change="+3" trend="up" icon={<ActivityIcon className="w-6 h-6" />} index={0} />
          <StatCard label="Data Processed" value="2.4 TB" change="+18%" trend="up" icon={<DatabaseIcon className="w-6 h-6" />} index={1} />
          <StatCard label="Avg Query Time" value="124ms" change="-12%" trend="up" icon={<ClockIcon className="w-6 h-6" />} index={2} />
          <StatCard label="Success Rate" value="99.8%" change="+0.2%" trend="up" icon={<CheckCircle2Icon className="w-6 h-6" />} index={3} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Active Pipelines */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-slate-50">
                Active Pipelines
              </h2>
              <button className="text-sm text-emerald-400 hover:text-emerald-300 font-medium transition-colors">
                View all
              </button>
            </div>

            {pipelines.map((pipeline, index) => <PipelineCard key={index} {...pipeline} index={index} />)}
          </div>

          {/* Activity Feed */}
          <div>
            <h2 className="text-xl font-bold text-slate-50 mb-4">
              Recent Activity
            </h2>
            <Card>
              {activities.map((activity, index) => <ActivityItem key={index} {...activity} index={index} />)}
            </Card>
          </div>
        </div>
      </div>

      <ConnectSourceModal isOpen={showConnectSource} onClose={() => setShowConnectSource(false)} />
      <NewPipelineModal isOpen={showNewPipeline} onClose={() => setShowNewPipeline(false)} />
    </div>;
}