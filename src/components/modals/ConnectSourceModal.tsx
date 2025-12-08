import React, { useState } from 'react';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Card } from '../ui/Card';
import { DatabaseIcon, CheckIcon } from 'lucide-react';
import { useToast } from '../ui/Toast';
interface ConnectSourceModalProps {
  isOpen: boolean;
  onClose: () => void;
}
interface SourceType {
  id: string;
  name: string;
  icon: string;
  category: 'kafka' | 'storage';
}
const sources: SourceType[] = [{
  id: 'kafka',
  name: 'Apache Kafka',
  icon: '🔄',
  category: 'kafka'
}, {
  id: 'redpanda',
  name: 'Redpanda',
  icon: '🐼',
  category: 'kafka'
}, {
  id: 'confluent',
  name: 'Confluent Cloud',
  icon: '☁️',
  category: 'kafka'
}, {
  id: 'msk',
  name: 'Amazon MSK',
  icon: '📦',
  category: 'kafka'
}, {
  id: 'eventhubs',
  name: 'Azure Event Hubs',
  icon: '🔷',
  category: 'kafka'
}, {
  id: 's3',
  name: 'Amazon S3',
  icon: '🪣',
  category: 'storage'
}, {
  id: 'gcs',
  name: 'Google Cloud Storage',
  icon: '☁️',
  category: 'storage'
}, {
  id: 'azure',
  name: 'Azure Blob Storage',
  icon: '🔷',
  category: 'storage'
}];
export function ConnectSourceModal({
  isOpen,
  onClose
}: ConnectSourceModalProps) {
  const [step, setStep] = useState<'select' | 'configure'>('select');
  const [selectedSource, setSelectedSource] = useState<string | null>(null);
  const {
    showToast
  } = useToast();
  const handleSourceSelect = (sourceId: string) => {
    setSelectedSource(sourceId);
    setStep('configure');
  };
  const handleBack = () => {
    setStep('select');
    setSelectedSource(null);
  };
  const handleConnect = () => {
    const source = sources.find(s => s.id === selectedSource);
    showToast('success', `Successfully connected to ${source?.name}`);
    setTimeout(() => {
      onClose();
      setStep('select');
      setSelectedSource(null);
    }, 500);
  };
  const source = sources.find(s => s.id === selectedSource);
  return <Modal isOpen={isOpen} onClose={onClose} title="Connect Data Source" size="lg">
      {step === 'select' ? <div>
          <p className="text-slate-400 mb-6">
            Choose a data source to connect to Alchemy. We support major Kafka
            providers and object storage systems.
          </p>

          <div className="space-y-6">
            <div>
              <h3 className="text-sm font-semibold text-slate-300 mb-3">
                Kafka & Streaming
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {sources.filter(s => s.category === 'kafka').map(source => <button key={source.id} onClick={() => handleSourceSelect(source.id)} className="flex items-center gap-3 p-4 bg-slate-800 border border-slate-700 rounded-lg hover:border-emerald-500 hover:bg-slate-800/80 transition-all text-left">
                      <span className="text-2xl">{source.icon}</span>
                      <span className="font-medium text-slate-200">
                        {source.name}
                      </span>
                    </button>)}
              </div>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-slate-300 mb-3">
                Object Storage
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {sources.filter(s => s.category === 'storage').map(source => <button key={source.id} onClick={() => handleSourceSelect(source.id)} className="flex items-center gap-3 p-4 bg-slate-800 border border-slate-700 rounded-lg hover:border-emerald-500 hover:bg-slate-800/80 transition-all text-left">
                      <span className="text-2xl">{source.icon}</span>
                      <span className="font-medium text-slate-200">
                        {source.name}
                      </span>
                    </button>)}
              </div>
            </div>
          </div>
        </div> : <div className="space-y-6">
          <Card className="bg-slate-800/50">
            <div className="flex items-center gap-3">
              <span className="text-3xl">{source?.icon}</span>
              <div>
                <h3 className="font-semibold text-slate-200">{source?.name}</h3>
                <p className="text-sm text-slate-400">
                  Configure connection details
                </p>
              </div>
            </div>
          </Card>

          <div className="space-y-4">
            <Input label="Connection Name" placeholder="e.g., Production Events Stream" defaultValue={`${source?.name} Connection`} />

            {source?.category === 'kafka' ? <>
                <Input label="Bootstrap Servers" placeholder="kafka-broker-1:9092,kafka-broker-2:9092" />
                <Input label="Topic" placeholder="events" />
                <Input label="Consumer Group" placeholder="alchemy-consumer" />
              </> : <>
                <Input label="Bucket/Container Name" placeholder="my-data-bucket" />
                <Input label="Region" placeholder="us-east-1" />
                <Input label="Access Key" type="password" placeholder="••••••••••••••••" />
                <Input label="Secret Key" type="password" placeholder="••••••••••••••••" />
              </>}
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-slate-800">
            <Button variant="ghost" onClick={handleBack}>
              Back
            </Button>
            <div className="flex gap-3">
              <Button variant="secondary" onClick={onClose}>
                Cancel
              </Button>
              <Button variant="primary" onClick={handleConnect}>
                <CheckIcon className="w-4 h-4" />
                Connect Source
              </Button>
            </div>
          </div>
        </div>}
    </Modal>;
}