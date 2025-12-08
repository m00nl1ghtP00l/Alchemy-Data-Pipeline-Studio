import React, { useState } from 'react';
import { PageHeader } from '../components/layout/PageHeader';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { NewPipelineModal } from '../components/modals/NewPipelineModal';
import { motion, AnimatePresence } from 'framer-motion';
import { PlusIcon, PlayCircleIcon, PauseIcon, AlertCircleIcon, ChevronDownIcon, ChevronUpIcon } from 'lucide-react';
interface PipelineCardProps {
  name: string;
  source: string;
  destination: string;
  status: 'running' | 'paused' | 'error';
  recordsProcessed: string;
  lastRun: string;
  index: number;
}
function PipelineCard({
  name,
  source,
  destination,
  status,
  recordsProcessed,
  lastRun,
  index
}: PipelineCardProps & {
  index: number;
}) {
  const [showDetails, setShowDetails] = useState(false);
  const statusConfig = {
    running: {
      badge: 'success',
      icon: <PlayCircleIcon className="w-4 h-4" />,
      label: 'Running'
    },
    paused: {
      badge: 'default',
      icon: <PauseIcon className="w-4 h-4" />,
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
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-3">
              <h3 className="text-lg font-semibold text-slate-50">{name}</h3>
              <Badge variant={config.badge as any}>
                <span className="flex items-center gap-1.5">
                  {config.icon}
                  {config.label}
                </span>
              </Badge>
            </div>
            <div className="space-y-1 text-sm">
              <div className="flex items-center gap-2">
                <span className="text-slate-500">Source:</span>
                <span className="text-slate-300 font-mono">{source}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-slate-500">Destination:</span>
                <span className="text-slate-300 font-mono">{destination}</span>
              </div>
            </div>
          </div>
        </div>

        <AnimatePresence>
          {showDetails && <motion.div initial={{
          height: 0,
          opacity: 0
        }} animate={{
          height: 'auto',
          opacity: 1
        }} exit={{
          height: 0,
          opacity: 0
        }} transition={{
          duration: 0.3,
          ease: [0.23, 1, 0.32, 1]
        }} className="overflow-hidden">
              <div className="mb-4 p-4 bg-slate-800/50 rounded-lg space-y-3 text-sm">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-slate-500 mb-1">Batch Interval</p>
                    <p className="text-slate-200 font-medium">5 minutes</p>
                  </div>
                  <div>
                    <p className="text-slate-500 mb-1">Table Engine</p>
                    <p className="text-slate-200 font-medium">MergeTree</p>
                  </div>
                  <div>
                    <p className="text-slate-500 mb-1">ORDER BY</p>
                    <p className="text-slate-200 font-mono text-xs">
                      (timestamp, user_id)
                    </p>
                  </div>
                  <div>
                    <p className="text-slate-500 mb-1">PARTITION BY</p>
                    <p className="text-slate-200 font-mono text-xs">
                      toYYYYMM(timestamp)
                    </p>
                  </div>
                </div>

                <div>
                  <p className="text-slate-500 mb-2">Transformation</p>
                  <div className="bg-slate-950 rounded p-3 font-mono text-xs text-slate-300 overflow-x-auto">
                    <div>user_id → user</div>
                    <div>event_type → event</div>
                    <div>timestamp → time</div>
                    <div>metadata.ip → ip_address (masked)</div>
                  </div>
                </div>

                <div className="flex gap-2 pt-2">
                  <Button variant="secondary" size="sm">
                    Edit Pipeline
                  </Button>
                  <Button variant="ghost" size="sm">
                    View Logs
                  </Button>
                  {status === 'running' ? <Button variant="ghost" size="sm">
                      <PauseIcon className="w-4 h-4" />
                      Pause
                    </Button> : <Button variant="ghost" size="sm">
                      <PlayCircleIcon className="w-4 h-4" />
                      Resume
                    </Button>}
                </div>
              </div>
            </motion.div>}
        </AnimatePresence>

        <div className="flex items-center justify-between text-sm pt-4 border-t border-slate-800">
          <div className="flex gap-6">
            <div>
              <span className="text-slate-500">Processed:</span>
              <span className="text-slate-300 font-medium ml-2">
                {recordsProcessed}
              </span>
            </div>
            <div>
              <span className="text-slate-500">Last run:</span>
              <span className="text-slate-300 font-medium ml-2">{lastRun}</span>
            </div>
          </div>
          <Button variant="ghost" size="sm" onClick={() => setShowDetails(!showDetails)}>
            <motion.div animate={{
            rotate: showDetails ? 180 : 0
          }} transition={{
            duration: 0.3
          }}>
              <ChevronDownIcon className="w-4 h-4" />
            </motion.div>
            {showDetails ? 'Hide Details' : 'View Details'}
          </Button>
        </div>
      </Card>
    </motion.div>;
}
export function Pipelines() {
  const [showNewPipeline, setShowNewPipeline] = useState(false);
  const pipelines = [{
    name: 'User Events Transformation',
    source: 'kafka://redpanda-prod/events',
    destination: 'clickhouse://cluster/events_processed',
    status: 'running' as const,
    recordsProcessed: '2.4M',
    lastRun: '2 minutes ago'
  }, {
    name: 'Analytics Aggregation',
    source: 's3://analytics-bucket/raw',
    destination: 'clickhouse://cluster/analytics_hourly',
    status: 'running' as const,
    recordsProcessed: '1.8M',
    lastRun: '5 minutes ago'
  }, {
    name: 'Transaction Processing',
    source: 'kafka://msk-cluster/transactions',
    destination: 'clickhouse://cluster/transactions',
    status: 'error' as const,
    recordsProcessed: '856K',
    lastRun: '12 minutes ago'
  }, {
    name: 'Customer Profile Sync',
    source: 'gcs://customer-data/profiles',
    destination: 'clickhouse://cluster/customers',
    status: 'paused' as const,
    recordsProcessed: '124K',
    lastRun: '2 hours ago'
  }];
  return <div className="flex-1 overflow-auto">
      <div className="max-w-7xl mx-auto p-8">
        <PageHeader title="Pipelines" description="Manage and monitor your data transformation pipelines" actions={<Button variant="primary" size="md" onClick={() => setShowNewPipeline(true)}>
              <PlusIcon className="w-4 h-4" />
              New Pipeline
            </Button>} />

        <div className="space-y-4">
          {pipelines.map((pipeline, index) => <PipelineCard key={index} {...pipeline} index={index} />)}
        </div>
      </div>

      <NewPipelineModal isOpen={showNewPipeline} onClose={() => setShowNewPipeline(false)} />
    </div>;
}