import React from 'react';
import { PageHeader } from '../components/layout/PageHeader';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { ActivityIcon, TrendingUpIcon, AlertTriangleIcon, CheckCircle2Icon } from 'lucide-react';
interface MetricCardProps {
  label: string;
  value: string;
  status: 'success' | 'warning' | 'error';
  trend?: string;
}
function MetricCard({
  label,
  value,
  status,
  trend
}: MetricCardProps) {
  const statusColors = {
    success: 'text-emerald-400',
    warning: 'text-amber-400',
    error: 'text-rose-400'
  };
  return <Card>
      <div className="flex items-start justify-between mb-2">
        <p className="text-slate-400 text-sm font-medium">{label}</p>
        {status === 'success' && <CheckCircle2Icon className="w-5 h-5 text-emerald-400" />}
        {status === 'warning' && <AlertTriangleIcon className="w-5 h-5 text-amber-400" />}
        {status === 'error' && <AlertTriangleIcon className="w-5 h-5 text-rose-400" />}
      </div>
      <p className={`text-2xl font-bold mb-1 ${statusColors[status]}`}>
        {value}
      </p>
      {trend && <div className="flex items-center gap-1.5">
          <TrendingUpIcon className="w-4 h-4 text-slate-500" />
          <span className="text-sm text-slate-500">{trend}</span>
        </div>}
    </Card>;
}
export function Monitoring() {
  return <div className="flex-1 overflow-auto">
      <div className="max-w-7xl mx-auto p-8">
        <PageHeader title="Monitoring" description="Real-time system health and performance metrics" />

        <div className="space-y-6">
          {/* System Health */}
          <div>
            <h2 className="text-xl font-bold text-slate-50 mb-4">
              System Health
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <MetricCard label="Overall Status" value="Healthy" status="success" />
              <MetricCard label="Active Pipelines" value="12/14" status="success" trend="+2 this week" />
              <MetricCard label="Failed Jobs" value="1" status="warning" trend="Last 24h" />
              <MetricCard label="Avg Latency" value="124ms" status="success" trend="-8% improvement" />
            </div>
          </div>

          {/* Pipeline Status */}
          <div>
            <h2 className="text-xl font-bold text-slate-50 mb-4">
              Pipeline Status
            </h2>
            <Card>
              <div className="space-y-3">
                {[{
                name: 'User Events Stream',
                status: 'success',
                throughput: '1.2k/sec',
                lag: '0ms'
              }, {
                name: 'Analytics Data Lake',
                status: 'success',
                throughput: '850/sec',
                lag: '12ms'
              }, {
                name: 'Transaction Logs',
                status: 'error',
                throughput: '0/sec',
                lag: '—'
              }, {
                name: 'Customer Profiles',
                status: 'success',
                throughput: '340/sec',
                lag: '5ms'
              }].map((pipeline, i) => <div key={i} className="flex items-center justify-between py-3 border-b border-slate-800 last:border-0">
                    <div className="flex items-center gap-3">
                      <Badge variant={pipeline.status as any}>
                        {pipeline.status === 'success' ? <CheckCircle2Icon className="w-3 h-3" /> : <AlertTriangleIcon className="w-3 h-3" />}
                      </Badge>
                      <span className="text-slate-200 font-medium">
                        {pipeline.name}
                      </span>
                    </div>
                    <div className="flex items-center gap-6 text-sm">
                      <div>
                        <span className="text-slate-500">Throughput:</span>
                        <span className="text-slate-300 font-medium ml-2">
                          {pipeline.throughput}
                        </span>
                      </div>
                      <div>
                        <span className="text-slate-500">Lag:</span>
                        <span className="text-slate-300 font-medium ml-2">
                          {pipeline.lag}
                        </span>
                      </div>
                    </div>
                  </div>)}
              </div>
            </Card>
          </div>

          {/* Recent Alerts */}
          <div>
            <h2 className="text-xl font-bold text-slate-50 mb-4">
              Recent Alerts
            </h2>
            <Card>
              <div className="space-y-3">
                <div className="flex items-start gap-3 py-3 border-b border-slate-800">
                  <AlertTriangleIcon className="w-5 h-5 text-rose-400 mt-0.5" />
                  <div className="flex-1">
                    <p className="text-slate-200 font-medium">
                      Transaction Logs pipeline failed
                    </p>
                    <p className="text-slate-400 text-sm mt-1">
                      Connection timeout to kafka://msk-cluster
                    </p>
                    <p className="text-slate-500 text-xs mt-2">
                      12 minutes ago
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 py-3 border-b border-slate-800">
                  <ActivityIcon className="w-5 h-5 text-cyan-400 mt-0.5" />
                  <div className="flex-1">
                    <p className="text-slate-200 font-medium">
                      High throughput detected
                    </p>
                    <p className="text-slate-400 text-sm mt-1">
                      User Events Stream processing 2.1k/sec
                    </p>
                    <p className="text-slate-500 text-xs mt-2">1 hour ago</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 py-3">
                  <CheckCircle2Icon className="w-5 h-5 text-emerald-400 mt-0.5" />
                  <div className="flex-1">
                    <p className="text-slate-200 font-medium">
                      Schema validation passed
                    </p>
                    <p className="text-slate-400 text-sm mt-1">
                      Customer Profiles updated successfully
                    </p>
                    <p className="text-slate-500 text-xs mt-2">2 hours ago</p>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>;
}