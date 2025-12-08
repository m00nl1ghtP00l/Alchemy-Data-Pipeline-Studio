import React, { useState } from 'react';
import { PageHeader } from '../components/layout/PageHeader';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { ConnectSourceModal } from '../components/modals/ConnectSourceModal';
import { PlusIcon, CheckCircle2Icon, AlertCircleIcon } from 'lucide-react';
interface SourceCardProps {
  name: string;
  type: string;
  status: 'connected' | 'error';
  endpoint: string;
  lastSync: string;
  onConfigure: () => void;
}
function SourceCard({
  name,
  type,
  status,
  endpoint,
  lastSync,
  onConfigure
}: SourceCardProps) {
  return <Card className="hover:border-slate-700 transition-colors">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <h3 className="text-lg font-semibold text-slate-50">{name}</h3>
            <Badge variant={status === 'connected' ? 'success' : 'error'}>
              <span className="flex items-center gap-1.5">
                {status === 'connected' ? <CheckCircle2Icon className="w-4 h-4" /> : <AlertCircleIcon className="w-4 h-4" />}
                {status === 'connected' ? 'Connected' : 'Error'}
              </span>
            </Badge>
          </div>
          <p className="text-slate-400 text-sm mb-1">{type}</p>
          <p className="text-slate-500 text-sm font-mono">{endpoint}</p>
        </div>
      </div>

      <div className="flex items-center justify-between text-sm pt-4 border-t border-slate-800">
        <div>
          <span className="text-slate-500">Last sync:</span>
          <span className="text-slate-300 font-medium ml-2">{lastSync}</span>
        </div>
        <Button variant="ghost" size="sm" onClick={onConfigure}>
          Configure
        </Button>
      </div>
    </Card>;
}
export function DataSources() {
  const [isConnectModalOpen, setIsConnectModalOpen] = useState(false);
  return <div className="flex-1 overflow-auto">
      <div className="max-w-7xl mx-auto p-8">
        <PageHeader title="Data Sources" description="Manage your connected data sources and streams" actions={<Button variant="primary" size="md" onClick={() => setIsConnectModalOpen(true)}>
              <PlusIcon className="w-4 h-4" />
              Connect Source
            </Button>} />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <SourceCard name="User Events Stream" type="Redpanda Kafka" status="connected" endpoint="kafka://redpanda-prod/events" lastSync="2 minutes ago" onConfigure={() => setIsConnectModalOpen(true)} />
          <SourceCard name="Analytics Data Lake" type="Amazon S3" status="connected" endpoint="s3://analytics-bucket/raw" lastSync="5 minutes ago" onConfigure={() => setIsConnectModalOpen(true)} />
          <SourceCard name="Transaction Logs" type="Amazon MSK" status="error" endpoint="kafka://msk-cluster/transactions" lastSync="12 minutes ago" onConfigure={() => setIsConnectModalOpen(true)} />
          <SourceCard name="Customer Profiles" type="Google Cloud Storage" status="connected" endpoint="gcs://customer-data/profiles" lastSync="1 hour ago" onConfigure={() => setIsConnectModalOpen(true)} />
        </div>
      </div>

      <ConnectSourceModal isOpen={isConnectModalOpen} onClose={() => setIsConnectModalOpen(false)} />
    </div>;
}