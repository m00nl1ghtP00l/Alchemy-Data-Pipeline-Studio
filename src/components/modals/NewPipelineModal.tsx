import React, { useState, Fragment, memo } from 'react';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Card } from '../ui/Card';
import { useToast } from '../ui/Toast';
import { WorkflowIcon, CheckIcon, SparklesIcon, ArrowRightIcon, EyeIcon, EyeOffIcon, ShieldIcon, AlertTriangleIcon, PlusIcon } from 'lucide-react';
interface NewPipelineModalProps {
  isOpen: boolean;
  onClose: () => void;
}
const sourceTypes = [{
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
  id: 's3',
  name: 'Amazon S3',
  icon: '🪣',
  category: 'storage'
}, {
  id: 'gcs',
  name: 'Google Cloud Storage',
  icon: '☁️',
  category: 'storage'
}];
export function NewPipelineModal({
  isOpen,
  onClose
}: NewPipelineModalProps) {
  const [step, setStep] = useState<'name' | 'source-config' | 'record' | 'schema' | 'transformer' | 'batching'>('name');
  const [sourceMode, setSourceMode] = useState<'existing' | 'new'>('existing');
  const [selectedSource, setSelectedSource] = useState('redpanda-events');
  const [newSourceType, setNewSourceType] = useState<string | null>(null);
  const [batchInterval, setBatchInterval] = useState(5);
  const [maskPII, setMaskPII] = useState(false);
  const [showMaskingGuide, setShowMaskingGuide] = useState(false);
  const [showTableConfig, setShowTableConfig] = useState(false);
  const [tableEngine, setTableEngine] = useState('MergeTree');
  const [orderByFields, setOrderByFields] = useState(['timestamp', 'user_id']);
  const [partitionBy, setPartitionBy] = useState('toYYYYMM(timestamp)');
  const [usePrimaryKey, setUsePrimaryKey] = useState(true);
  const [exampleRecord, setExampleRecord] = useState(`{
  "user_id": "usr_8x9k2m4n",
  "event_type": "page_view",
  "timestamp": "2024-01-15T14:23:45.123Z",
  "properties": {
    "page": "/dashboard",
    "referrer": "https://google.com",
    "session_id": "sess_abc123",
    "device": "desktop"
  },
  "metadata": {
    "ip": "192.168.1.100",
    "user_agent": "Mozilla/5.0..."
  }
}`);
  const [transformerFunction, setTransformerFunction] = useState(`{
  "user": <$.user_id>,
  "event": <$.event_type>,
  "time": <$.timestamp>,
  "page_url": <$.properties.page>,
  "source": <$.properties.referrer>,
  "session": <$.properties.session_id>,
  "device_type": <$.properties.device>,
  "ip_address": <mask($.metadata.ip, 'partial')>,
  "user_agent": <mask($.metadata.user_agent, 'full')>
}`);
  const {
    showToast
  } = useToast();
  const handleCreate = () => {
    showToast('success', 'Pipeline created successfully');
    setTimeout(() => {
      onClose();
      setStep('name');
      setSourceMode('existing');
      setSelectedSource('redpanda-events');
      setNewSourceType(null);
    }, 500);
  };
  const formatBatchTime = (minutes: number) => {
    if (minutes < 60) return `${minutes}m`;
    return `${minutes / 60}h`;
  };
  const hasMaskingFunctions = () => {
    return transformerFunction.includes('mask(') || transformerFunction.includes('hash(');
  };
  const getMaskedFieldCount = () => {
    const maskMatches = transformerFunction.match(/mask\(/g);
    const hashMatches = transformerFunction.match(/hash\(/g);
    return (maskMatches?.length || 0) + (hashMatches?.length || 0);
  };
  const getMaskedPreview = () => {
    if (!maskPII) {
      return `{
  "user": "usr_8x9k2m4n",
  "event": "page_view",
  "time": "2024-01-15T14:23:45.123Z",
  "page_url": "/dashboard",
  "source": "https://google.com",
  "session": "sess_abc123",
  "device_type": "desktop",
  "ip_address": "192.168.*.*",
  "user_agent": "********"
}`;
    }
    return `{
  "user": "usr_8x9k2m4n",
  "event": "page_view",
  "time": "2024-01-15T14:23:45.123Z",
  "page_url": "/dashboard",
  "source": "https://google.com",
  "session": "sess_abc123",
  "device_type": "desktop",
  "ip_address": "***.***.*.***",
  "user_agent": "********"
}`;
  };
  const allSteps = ['name', 'source-config', 'record', 'schema', 'transformer', 'batching'];
  const activeSteps = sourceMode === 'new' ? allSteps : allSteps.filter(s => s !== 'source-config');
  const currentStepIndex = activeSteps.indexOf(step);
  const existingSources = [{
    id: 'redpanda-events',
    name: 'User Events Stream',
    icon: '🔄',
    endpoint: 'kafka://redpanda-prod/events'
  }, {
    id: 's3-analytics',
    name: 'Analytics Data Lake',
    icon: '🪣',
    endpoint: 's3://analytics-bucket/raw'
  }, {
    id: 'msk-transactions',
    name: 'Transaction Logs',
    icon: '📦',
    endpoint: 'kafka://msk-cluster/transactions'
  }];
  const selectedNewSource = sourceTypes.find(s => s.id === newSourceType);
  return <Modal isOpen={isOpen} onClose={onClose} title="Create New Pipeline" size="xl">
      <div className="space-y-6">
        <div className="flex items-center gap-2">
          {activeSteps.map((s, i) => <span key={i}>
              <Fragment key={s}>
                <div className={`flex items-center justify-center w-8 h-8 rounded-full text-sm font-medium transition-all ${currentStepIndex === i ? 'bg-emerald-500 text-white' : currentStepIndex > i ? 'bg-emerald-500/20 text-emerald-400' : 'bg-slate-800 text-slate-400'}`}>
                  {currentStepIndex > i ? <CheckIcon className="w-4 h-4" /> : i + 1}
                </div>

                {i < activeSteps.length - 1 && <div className="flex-1 h-0.5 bg-slate-800" />}
              </Fragment>
            </span>)}
        </div>

        {step === 'name' && <>
            <div className="space-y-6">
              <div>
                <p className="text-slate-400 mb-4">
                  Give your pipeline a descriptive name and choose a data source
                  to transform.
                </p>
                <Input label="Pipeline Name" placeholder="e.g., User Events Transformation" defaultValue="User Events Transformation" />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-4">
                  Data Source
                </label>

                <div className="space-y-4">
                  <label className="flex items-start gap-3 p-4 bg-slate-800 border-2 border-emerald-500 rounded-lg cursor-pointer">
                    <input type="radio" name="sourceMode" checked={sourceMode === 'existing'} onChange={() => setSourceMode('existing')} className="mt-0.5" />
                    <div className="flex-1">
                      <p className="font-medium text-slate-200 mb-1">
                        Use Existing Source
                      </p>
                      <p className="text-sm text-slate-400 mb-3">
                        Select from your connected data sources
                      </p>

                      {sourceMode === 'existing' && <div className="space-y-2">
                          {existingSources.map(source => <button key={source.id} onClick={() => setSelectedSource(source.id)} className={`w-full flex items-center justify-between p-3 bg-slate-900 rounded-lg transition-all text-left ${selectedSource === source.id ? 'border-2 border-emerald-500' : 'border border-slate-700 hover:border-slate-600'}`}>
                              <div className="flex items-center gap-3">
                                <span className="text-xl">{source.icon}</span>
                                <div>
                                  <p className="font-medium text-slate-200 text-sm">
                                    {source.name}
                                  </p>
                                  <p className="text-xs text-slate-400 font-mono">
                                    {source.endpoint}
                                  </p>
                                </div>
                              </div>
                              {selectedSource === source.id && <CheckIcon className="w-4 h-4 text-emerald-400" />}
                            </button>)}
                        </div>}
                    </div>
                  </label>

                  <label className={`flex items-start gap-3 p-4 bg-slate-800 rounded-lg cursor-pointer transition-all ${sourceMode === 'new' ? 'border-2 border-emerald-500' : 'border-2 border-slate-700 hover:border-slate-600'}`}>
                    <input type="radio" name="sourceMode" checked={sourceMode === 'new'} onChange={() => setSourceMode('new')} className="mt-0.5" />
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <PlusIcon className="w-4 h-4 text-emerald-400" />
                        <p className="font-medium text-slate-200">
                          Connect New Source
                        </p>
                      </div>
                      <p className="text-sm text-slate-400 mb-3">
                        Add a new data source to Alchemy
                      </p>

                      {sourceMode === 'new' && <div className="space-y-3">
                          <div>
                            <p className="text-xs font-medium text-slate-400 mb-2">
                              STREAMING
                            </p>
                            <div className="grid grid-cols-2 gap-2">
                              {sourceTypes.filter(s => s.category === 'kafka').map(source => <button key={source.id} onClick={() => setNewSourceType(source.id)} className={`flex items-center gap-2 p-2.5 bg-slate-900 rounded-lg transition-all text-left text-sm ${newSourceType === source.id ? 'border-2 border-emerald-500' : 'border border-slate-700 hover:border-slate-600'}`}>
                                    <span className="text-lg">
                                      {source.icon}
                                    </span>
                                    <span className="font-medium text-slate-200">
                                      {source.name}
                                    </span>
                                  </button>)}
                            </div>
                          </div>

                          <div>
                            <p className="text-xs font-medium text-slate-400 mb-2">
                              STORAGE
                            </p>
                            <div className="grid grid-cols-2 gap-2">
                              {sourceTypes.filter(s => s.category === 'storage').map(source => <button key={source.id} onClick={() => setNewSourceType(source.id)} className={`flex items-center gap-2 p-2.5 bg-slate-900 rounded-lg transition-all text-left text-sm ${newSourceType === source.id ? 'border-2 border-emerald-500' : 'border border-slate-700 hover:border-slate-600'}`}>
                                    <span className="text-lg">
                                      {source.icon}
                                    </span>
                                    <span className="font-medium text-slate-200">
                                      {source.name}
                                    </span>
                                  </button>)}
                            </div>
                          </div>
                        </div>}
                    </div>
                  </label>
                </div>
              </div>
            </div>
          </>}

        {step === 'source-config' && <>
            <div className="space-y-6">
              <Card className="bg-emerald-500/5 border-emerald-500/20">
                <div className="flex items-center gap-3">
                  <span className="text-3xl">{selectedNewSource?.icon}</span>
                  <div>
                    <h3 className="font-semibold text-slate-200">
                      {selectedNewSource?.name}
                    </h3>
                    <p className="text-sm text-slate-400">
                      Configure connection details
                    </p>
                  </div>
                </div>
              </Card>

              <div className="space-y-4">
                <Input label="Connection Name" placeholder="e.g., Production Events Stream" defaultValue={`${selectedNewSource?.name} Connection`} />

                {selectedNewSource?.category === 'kafka' ? <>
                    <Input label="Bootstrap Servers" placeholder="kafka-broker-1:9092,kafka-broker-2:9092" defaultValue="kafka-prod-1.example.com:9092" />
                    <Input label="Topic" placeholder="events" defaultValue="user-events" />
                    <Input label="Consumer Group" placeholder="alchemy-consumer" defaultValue="alchemy-pipeline-1" />
                  </> : <>
                    <Input label="Bucket/Container Name" placeholder="my-data-bucket" defaultValue="analytics-data-prod" />
                    <Input label="Region" placeholder="us-east-1" defaultValue="us-east-1" />
                    <Input label="Access Key" type="password" placeholder="••••••••••••••••" defaultValue="AKIAIOSFODNN7EXAMPLE" />
                    <Input label="Secret Key" type="password" placeholder="••••••••••••••••" defaultValue="wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY" />
                  </>}
              </div>
            </div>
          </>}

        {step === 'record' && <>
            <div className="space-y-4">
              <div className="flex items-start gap-3 p-4 bg-cyan-500/10 border border-cyan-500/20 rounded-lg">
                <SparklesIcon className="w-5 h-5 text-cyan-400 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-cyan-300 font-medium mb-1">
                    Paste an example record
                  </p>
                  <p className="text-cyan-400/80 text-sm">
                    Alchemy will automatically detect the schema and help you
                    build a transformation function.
                  </p>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Example Record (JSON)
                </label>
                <textarea value={exampleRecord} onChange={e => setExampleRecord(e.target.value)} className="w-full h-80 bg-slate-950 border border-slate-700 rounded-lg text-slate-100 font-mono text-sm p-4 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent resize-none." spellCheck={false} placeholder="Paste a sample JSON record from your data source..." />
                <p className="text-slate-500 text-sm mt-2">
                  Tip: Copy a real record from your source for best results
                </p>
              </div>
            </div>
          </>}

        {step === 'schema' && <div className="space-y-4">
            <Card className="bg-emerald-500/5 border-emerald-500/20">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-emerald-500/10 rounded-lg flex items-center justify-center">
                  <CheckIcon className="w-5 h-5 text-emerald-400" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-200">
                    Schema Detected Successfully
                  </h3>
                  <p className="text-sm text-slate-400">
                    Found 8 fields across 3 nested levels
                  </p>
                </div>
              </div>
              <div className="bg-slate-950 rounded-lg p-4 font-mono text-sm">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-cyan-400">user_id</span>
                    <span className="text-slate-600">:</span>
                    <span className="text-amber-400">String</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-cyan-400">event_type</span>
                    <span className="text-slate-600">:</span>
                    <span className="text-amber-400">String</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-cyan-400">timestamp</span>
                    <span className="text-slate-600">:</span>
                    <span className="text-amber-400">DateTime</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-cyan-400">properties.page</span>
                    <span className="text-slate-600">:</span>
                    <span className="text-amber-400">String</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-cyan-400">properties.referrer</span>
                    <span className="text-slate-600">:</span>
                    <span className="text-amber-400">String</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-cyan-400">properties.session_id</span>
                    <span className="text-slate-600">:</span>
                    <span className="text-amber-400">String</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-cyan-400">properties.device</span>
                    <span className="text-slate-600">:</span>
                    <span className="text-amber-400">String</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-cyan-400">metadata.ip</span>
                    <span className="text-slate-600">:</span>
                    <span className="text-amber-400">String</span>
                  </div>
                </div>
              </div>
            </Card>

            <Card className="bg-cyan-500/5 border-cyan-500/20">
              <div className="flex items-start gap-3 mb-4">
                <div className="w-10 h-10 bg-cyan-500/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <SparklesIcon className="w-5 h-5 text-cyan-400" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-slate-200 mb-1">
                    Optimized for Event Analytics
                  </h3>
                  <p className="text-sm text-slate-400 mb-3">
                    ClickHouse table configured for high-performance time-series
                    queries
                  </p>

                  <div className="space-y-3">
                    <div className="bg-slate-950 rounded-lg p-3">
                      <div className="flex items-start gap-2 mb-2">
                        <code className="text-emerald-400 text-sm font-mono">
                          ORDER BY
                        </code>
                        <code className="text-slate-300 text-sm font-mono">
                          (timestamp, user_id)
                        </code>
                      </div>
                      <ul className="space-y-1 text-xs text-slate-400">
                        <li className="flex items-start gap-2">
                          <CheckIcon className="w-3 h-3 text-emerald-400 mt-0.5 flex-shrink-0" />
                          <span>
                            Efficient time-range queries (WHERE timestamp
                            BETWEEN)
                          </span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckIcon className="w-3 h-3 text-emerald-400 mt-0.5 flex-shrink-0" />
                          <span>
                            Optimal compression for chronologically sorted data
                          </span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckIcon className="w-3 h-3 text-emerald-400 mt-0.5 flex-shrink-0" />
                          <span>
                            Fast user-level aggregations (GROUP BY user_id)
                          </span>
                        </li>
                      </ul>
                    </div>

                    <div className="bg-slate-950 rounded-lg p-3">
                      <div className="flex items-start gap-2 mb-2">
                        <code className="text-cyan-400 text-sm font-mono">
                          PARTITION BY
                        </code>
                        <code className="text-slate-300 text-sm font-mono">
                          toYYYYMM(timestamp)
                        </code>
                      </div>
                      <ul className="space-y-1 text-xs text-slate-400">
                        <li className="flex items-start gap-2">
                          <CheckIcon className="w-3 h-3 text-cyan-400 mt-0.5 flex-shrink-0" />
                          <span>
                            Monthly partitions for efficient data lifecycle
                            management
                          </span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckIcon className="w-3 h-3 text-cyan-400 mt-0.5 flex-shrink-0" />
                          <span>Query optimization via partition pruning</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckIcon className="w-3 h-3 text-cyan-400 mt-0.5 flex-shrink-0" />
                          <span>
                            Easy cleanup with DROP PARTITION for old data
                          </span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              <button onClick={() => setShowTableConfig(!showTableConfig)} className="w-full mt-3 px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg hover:border-cyan-500 transition-all text-sm font-medium text-slate-300">
                {showTableConfig ? '− Hide Configuration' : '+ Customize Configuration'}
              </button>

              {showTableConfig && <div className="mt-4 pt-4 border-t border-slate-700 space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">
                      Table Engine
                    </label>
                    <div className="space-y-2">
                      <label className="flex items-start gap-3 p-3 bg-slate-900 border border-slate-700 rounded-lg cursor-pointer hover:border-slate-600 transition-all">
                        <input type="radio" name="engine" checked={tableEngine === 'MergeTree'} onChange={() => setTableEngine('MergeTree')} className="mt-0.5" />
                        <div>
                          <p className="font-medium text-slate-200 text-sm">
                            MergeTree
                          </p>
                          <p className="text-xs text-slate-400">
                            Standard engine for event logs and analytics
                          </p>
                        </div>
                      </label>
                      <label className="flex items-start gap-3 p-3 bg-slate-900 border border-slate-700 rounded-lg cursor-pointer hover:border-slate-600 transition-all">
                        <input type="radio" name="engine" checked={tableEngine === 'ReplacingMergeTree'} onChange={() => setTableEngine('ReplacingMergeTree')} className="mt-0.5" />
                        <div>
                          <p className="font-medium text-slate-200 text-sm">
                            ReplacingMergeTree
                          </p>
                          <p className="text-xs text-slate-400">
                            Deduplicates rows with same ORDER BY key
                          </p>
                        </div>
                      </label>
                      <label className="flex items-start gap-3 p-3 bg-slate-900 border border-slate-700 rounded-lg cursor-pointer hover:border-slate-600 transition-all">
                        <input type="radio" name="engine" checked={tableEngine === 'SummingMergeTree'} onChange={() => setTableEngine('SummingMergeTree')} className="mt-0.5" />
                        <div>
                          <p className="font-medium text-slate-200 text-sm">
                            SummingMergeTree
                          </p>
                          <p className="text-xs text-slate-400">
                            Pre-aggregates numeric columns for metrics
                          </p>
                        </div>
                      </label>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">
                      ORDER BY (Sorting Key)
                    </label>
                    <div className="flex gap-2 mb-2">
                      <select value={orderByFields[0]} onChange={e => setOrderByFields([e.target.value, orderByFields[1]])} className="flex-1 bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500">
                        <option value="timestamp">timestamp</option>
                        <option value="user_id">user_id</option>
                        <option value="event_type">event_type</option>
                      </select>
                      <select value={orderByFields[1]} onChange={e => setOrderByFields([orderByFields[0], e.target.value])} className="flex-1 bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500">
                        <option value="user_id">user_id</option>
                        <option value="event_type">event_type</option>
                        <option value="timestamp">timestamp</option>
                      </select>
                    </div>
                    <p className="text-xs text-slate-500">
                      Determines physical data layout and query performance
                    </p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">
                      PARTITION BY
                    </label>
                    <div className="space-y-2">
                      <label className="flex items-center gap-2 p-2 bg-slate-900 border border-slate-700 rounded-lg cursor-pointer hover:border-slate-600 transition-all">
                        <input type="radio" name="partition" checked={partitionBy === 'toYYYYMM(timestamp)'} onChange={() => setPartitionBy('toYYYYMM(timestamp)')} />
                        <code className="text-sm text-slate-300 font-mono">
                          toYYYYMM(timestamp)
                        </code>
                        <span className="text-xs text-slate-400">
                          - Monthly partitions
                        </span>
                      </label>
                      <label className="flex items-center gap-2 p-2 bg-slate-900 border border-slate-700 rounded-lg cursor-pointer hover:border-slate-600 transition-all">
                        <input type="radio" name="partition" checked={partitionBy === 'toDate(timestamp)'} onChange={() => setPartitionBy('toDate(timestamp)')} />
                        <code className="text-sm text-slate-300 font-mono">
                          toDate(timestamp)
                        </code>
                        <span className="text-xs text-slate-400">
                          - Daily partitions
                        </span>
                      </label>
                      <label className="flex items-center gap-2 p-2 bg-slate-900 border border-slate-700 rounded-lg cursor-pointer hover:border-slate-600 transition-all">
                        <input type="radio" name="partition" checked={partitionBy === 'none'} onChange={() => setPartitionBy('none')} />
                        <span className="text-sm text-slate-300">
                          No partitioning
                        </span>
                      </label>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">
                      PRIMARY KEY
                    </label>
                    <div className="space-y-2">
                      <label className="flex items-start gap-3 p-3 bg-slate-900 border border-slate-700 rounded-lg cursor-pointer hover:border-slate-600 transition-all">
                        <input type="radio" name="primaryKey" checked={usePrimaryKey} onChange={() => setUsePrimaryKey(true)} className="mt-0.5" />
                        <div className="flex-1">
                          <p className="font-medium text-slate-200 text-sm">
                            Use ORDER BY as PRIMARY KEY
                          </p>
                          <p className="text-xs text-slate-400 mt-1">
                            Recommended for most cases. Primary index includes
                            all ORDER BY columns.
                          </p>
                        </div>
                      </label>

                      <label className="flex items-start gap-3 p-3 bg-slate-900 border border-slate-700 rounded-lg cursor-pointer hover:border-slate-600 transition-all">
                        <input type="radio" name="primaryKey" checked={!usePrimaryKey} onChange={() => setUsePrimaryKey(false)} className="mt-0.5" />
                        <div className="flex-1">
                          <p className="font-medium text-slate-200 text-sm">
                            Custom PRIMARY KEY (prefix of ORDER BY)
                          </p>
                          <p className="text-xs text-slate-400 mt-1 mb-3">
                            Use fewer columns for sparse index optimization.
                            Reduces memory usage.
                          </p>

                          {!usePrimaryKey && <div className="space-y-2">
                              <select className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500">
                                <option value="timestamp">
                                  timestamp only
                                </option>
                                <option value="timestamp,user_id">
                                  (timestamp, user_id)
                                </option>
                              </select>
                              <div className="flex items-start gap-2 p-2 bg-amber-500/10 border border-amber-500/20 rounded text-xs text-amber-300">
                                <AlertTriangleIcon className="w-3 h-3 mt-0.5 flex-shrink-0" />
                                <span>
                                  PRIMARY KEY must be a prefix of ORDER BY
                                  columns
                                </span>
                              </div>
                            </div>}
                        </div>
                      </label>
                    </div>
                  </div>
                </div>}
            </Card>

            <div className="grid grid-cols-3 gap-4 text-center">
              <div className="p-4 bg-slate-800/50 rounded-lg">
                <p className="text-2xl font-bold text-emerald-400">8</p>
                <p className="text-sm text-slate-400 mt-1">Fields</p>
              </div>
              <div className="p-4 bg-slate-800/50 rounded-lg">
                <p className="text-2xl font-bold text-cyan-400">3</p>
                <p className="text-sm text-slate-400 mt-1">Nested Levels</p>
              </div>
              <div className="p-4 bg-slate-800/50 rounded-lg">
                <p className="text-2xl font-bold text-amber-400">2</p>
                <p className="text-sm text-slate-400 mt-1">Indexes</p>
              </div>
            </div>
          </div>}

        {step === 'transformer' && <div className="space-y-4">
            <div className="flex items-start gap-3 p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-lg">
              <WorkflowIcon className="w-5 h-5 text-emerald-400 mt-0.5 flex-shrink-0" />
              <div className="flex-1">
                <p className="text-emerald-300 font-medium mb-1">
                  Define your transformation function
                </p>
                <p className="text-emerald-400/80 text-sm">
                  Use JSONPath syntax{' '}
                  <code className="px-1.5 py-0.5 bg-slate-950 rounded text-cyan-400">
                    &lt;$.field.path&gt;
                  </code>{' '}
                  to extract and map fields. Protect PII with{' '}
                  <code className="px-1.5 py-0.5 bg-slate-950 rounded text-amber-400">
                    mask()
                  </code>{' '}
                  or{' '}
                  <code className="px-1.5 py-0.5 bg-slate-950 rounded text-amber-400">
                    hash()
                  </code>{' '}
                  functions.
                </p>
              </div>
              <button onClick={() => setShowMaskingGuide(!showMaskingGuide)} className="px-3 py-1.5 text-sm bg-slate-800 border border-slate-700 rounded-lg hover:border-emerald-500 transition-all text-slate-300 whitespace-nowrap">
                <ShieldIcon className="w-4 h-4 inline mr-1.5" />
                {showMaskingGuide ? 'Hide' : 'Show'} Guide
              </button>
            </div>

            {showMaskingGuide && <Card className="bg-slate-800/50 border-slate-700">
                <h3 className="text-sm font-semibold text-slate-200 mb-3 flex items-center gap-2">
                  <ShieldIcon className="w-4 h-4 text-amber-400" />
                  PII Protection Functions
                </h3>

                <div className="space-y-4 text-sm">
                  <div>
                    <p className="font-medium text-slate-300 mb-2">
                      mask() - Partial or Full Masking
                    </p>

                    <div className="bg-slate-950 rounded p-3 font-mono text-xs space-y-1">
                      <div>
                        <span className="text-slate-500">
                          {' '}
                          // Partial masking (keeps structure)
                        </span>
                      </div>

                      {'// Partial masking (keeps structure)</span></div>'}
                      <div>
                        <span className="text-cyan-400">"ip"</span>:{' '}
                        <span className="text-amber-400">
                          &lt;mask($.ip, 'partial')&gt;
                        </span>{' '}
                        <span className="text-slate-600">→ "192.168.*.*"</span>
                      </div>
                      <div>
                        <span className="text-cyan-400">"email"</span>:{' '}
                        <span className="text-amber-400">
                          &lt;mask($.email, 'partial')&gt;
                        </span>{' '}
                        <span className="text-slate-600">
                          → "j***@ex******.com"
                        </span>
                      </div>

                      <div className="pt-2">
                        <span className="text-slate-500"> // Full masking</span>
                      </div>
                      {'// Full masking</span></div>'}
                      <div>
                        <span className="text-cyan-400">"token"</span>:{' '}
                        <span className="text-amber-400">
                          &lt;mask($.token, 'full')&gt;
                        </span>{' '}
                        <span className="text-slate-600">→ "********"</span>
                      </div>
                      <div className="pt-2">
                        <span className="text-slate-500">
                          {' '}
                          // Last 4 digits (credit cards, phones)
                        </span>
                      </div>

                      {'// Last 4 digits (credit cards, phones)</span></div>'}
                      <div>
                        <span className="text-cyan-400">"card"</span>:{' '}
                        <span className="text-amber-400">
                          &lt;mask($.card, 'last4')&gt;
                        </span>{' '}
                        <span className="text-slate-600">
                          → "****-****-****-1234"
                        </span>
                      </div>
                    </div>
                  </div>
                  <div>
                    <p className="font-medium text-slate-300 mb-2">
                      hash() - One-Way Hashing
                    </p>

                    <div className="bg-slate-950 rounded p-3 font-mono text-xs space-y-1">
                      <div>
                        <span className="text-slate-500">
                          {' '}
                          // SHA-256 (recommended for most use cases)
                        </span>
                      </div>

                      {'// SHA-256 (recommended for most use cases)</span></div>'}
                      <div>
                        <span className="text-cyan-400">"email_hash"</span>:{' '}
                        <span className="text-amber-400">
                          &lt;hash($.email, 'sha256')&gt;
                        </span>
                      </div>
                      <div className="pt-2">
                        <span className="text-slate-500">
                          {' '}
                          // MD5 (faster, less secure)
                        </span>
                      </div>

                      {'// MD5 (faster, less secure)</span></div>'}
                      <div>
                        <span className="text-cyan-400">"user_hash"</span>:{' '}
                        <span className="text-amber-400">
                          &lt;hash($.user_id, 'md5')&gt;
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-2 p-3 bg-amber-500/10 border border-amber-500/20 rounded-lg">
                    <AlertTriangleIcon className="w-4 h-4 text-amber-400 mt-0.5 flex-shrink-0" />
                    <p className="text-amber-300 text-xs">
                      <strong>Warning:</strong> Masking and hashing permanently
                      transform data before storage in ClickHouse. This cannot
                      be reversed.
                    </p>
                  </div>
                </div>
              </Card>}

            {hasMaskingFunctions() && <>
                <div className="flex items-start gap-3 p-4 bg-amber-500/10 border border-amber-500/30 rounded-lg">
                  <AlertTriangleIcon className="w-5 h-5 text-amber-400 mt-0.5 flex-shrink-0" />
                  <div className="flex-1">
                    <p className="text-amber-300 font-medium mb-1">
                      Data Masking Enabled ({getMaskedFieldCount()}{' '}
                      {getMaskedFieldCount() === 1 ? 'field' : 'fields'})
                    </p>
                    <p className="text-amber-400/80 text-sm">
                      Selected fields will be permanently masked in ClickHouse.
                      Original values will not be stored.
                    </p>
                  </div>
                </div>
              </>}

            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="block text-sm font-medium text-slate-300">
                    Original Record
                  </label>
                  <span className="text-xs text-slate-500">Read-only</span>
                </div>
                <div className="h-96 bg-slate-950 border border-slate-700 rounded-lg overflow-auto">
                  <pre className="text-slate-100 font-mono text-sm p-4 leading-relaxed">
                    <code>{exampleRecord}</code>
                  </pre>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="block text-sm font-medium text-slate-300">
                    Transformer Function
                  </label>
                  <ArrowRightIcon className="w-4 h-4 text-emerald-400" />
                </div>
                <textarea value={transformerFunction} onChange={e => setTransformerFunction(e.target.value)} className="w-full h-96 bg-slate-950 border border-emerald-500/30 rounded-lg text-slate-100 font-mono text-sm p-4 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent resize-none leading-relaxed" spellCheck={false} placeholder="Define your transformation..." />
              </div>
            </div>

            <Card className="bg-slate-800/50">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <SparklesIcon className="w-4 h-4 text-cyan-400" />
                  <h3 className="text-sm font-semibold text-slate-300">
                    Transformed Output Preview
                  </h3>
                </div>
                <button onClick={() => setMaskPII(!maskPII)} className="flex items-center gap-2 px-3 py-1.5 text-sm rounded-lg bg-slate-800 border border-slate-700 hover:border-slate-600 transition-all text-slate-300">
                  {maskPII ? <>
                      <EyeOffIcon className="w-4 h-4" />
                      <span>Hiding PII</span>
                    </> : <>
                      <EyeIcon className="w-4 h-4" />
                      <span>Show All</span>
                    </>}
                </button>
              </div>
              <div className="bg-slate-950 rounded-lg p-4 font-mono text-sm">
                <pre className="text-slate-100 leading-relaxed">
                  {getMaskedPreview()}
                </pre>
              </div>
            </Card>

            <div className="flex items-start gap-2 text-sm text-slate-400">
              <span className="text-slate-500">💡</span>
              <p>
                Your transformer flattens nested fields and masks sensitive
                data. Use{' '}
                <code className="px-1 py-0.5 bg-slate-800 rounded text-amber-400">
                  mask()
                </code>{' '}
                for partial masking or{' '}
                <code className="px-1 py-0.5 bg-slate-800 rounded text-amber-400">
                  hash()
                </code>{' '}
                for one-way anonymization.
              </p>
            </div>
          </div>}

        {step === 'batching' && <>
            <div className="space-y-6">
              <p className="text-slate-400">
                Configure how frequently records should be batched before
                writing to ClickHouse.
              </p>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-slate-300">
                    Batch Interval
                  </h3>
                  <span className="text-lg font-mono font-bold text-emerald-400">
                    {formatBatchTime(batchInterval)}
                  </span>
                </div>

                <div className="space-y-3">
                  <div className="relative">
                    <input type="range" min="1" max="10" value={batchInterval} onChange={e => setBatchInterval(Number(e.target.value))} className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer
                      [&::-webkit-slider-thumb]:appearance-none
                      [&::-webkit-slider-thumb]:w-5
                      [&::-webkit-slider-thumb]:h-5
                      [&::-webkit-slider-thumb]:rounded-full
                      [&::-webkit-slider-thumb]:bg-emerald-500
                      [&::-webkit-slider-thumb]:cursor-pointer
                      [&::-webkit-slider-thumb]:shadow-lg
                      [&::-webkit-slider-thumb]:shadow-emerald-500/20
                      [&::-webkit-slider-thumb]:hover:bg-emerald-400
                      [&::-webkit-slider-thumb]:transition-all
                      [&::-moz-range-thumb]:w-5
                      [&::-moz-range-thumb]:h-5
                      [&::-moz-range-thumb]:rounded-full
                      [&::-moz-range-thumb]:bg-emerald-500
                      [&::-moz-range-thumb]:border-0
                      [&::-moz-range-thumb]:cursor-pointer
                      [&::-moz-range-thumb]:shadow-lg
                      [&::-moz-range-thumb]:shadow-emerald-500/20
                      [&::-moz-range-thumb]:hover:bg-emerald-400
                      [&::-moz-range-thumb]:transition-all" style={{
                  background: `linear-gradient(to right, rgb(16 185 129) 0%, rgb(16 185 129) ${(batchInterval - 1) / 9 * 100}%, rgb(30 41 59) ${(batchInterval - 1) / 9 * 100}%, rgb(30 41 59) 100%)`
                }} />
                    <div className="flex justify-between text-xs text-slate-500 mt-2">
                      <span>1m</span>
                      <span>3m</span>
                      <span>5m</span>
                      <span>7m</span>
                      <span>10m</span>
                    </div>
                  </div>

                  <Card className="bg-slate-800/50 border-slate-700">
                    <div className="space-y-3">
                      <p className="text-sm text-slate-300">
                        Records will be batched every{' '}
                        <span className="font-semibold text-emerald-400">
                          {formatBatchTime(batchInterval)}
                        </span>{' '}
                        before writing to ClickHouse.
                      </p>

                      {batchInterval <= 2 && <div className="flex items-start gap-2 p-3 bg-amber-500/10 border border-amber-500/20 rounded-lg">
                          <span className="text-amber-400 text-sm">⚠️</span>
                          <p className="text-sm text-amber-300">
                            Lower intervals provide fresher data but may
                            increase write costs and reduce compression
                            efficiency.
                          </p>
                        </div>}

                      {batchInterval >= 8 && <div className="flex items-start gap-2 p-3 bg-cyan-500/10 border border-cyan-500/20 rounded-lg">
                          <span className="text-cyan-400 text-sm">✓</span>
                          <p className="text-sm text-cyan-300">
                            Higher intervals reduce write costs and improve
                            compression, ideal for analytical workloads.
                          </p>
                        </div>}

                      {batchInterval > 2 && batchInterval < 8 && <div className="flex items-start gap-2 p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-lg">
                          <span className="text-emerald-400 text-sm">✓</span>
                          <p className="text-sm text-emerald-300">
                            Balanced interval for most use cases—fresh data with
                            reasonable costs.
                          </p>
                        </div>}
                    </div>
                  </Card>
                </div>
              </div>
            </div>
          </>}

        <div className="flex items-center justify-between pt-4 border-t border-slate-800">
          <Button variant="ghost" onClick={() => {
          const currentIndex = activeSteps.indexOf(step);
          if (currentIndex > 0) {
            setStep(activeSteps[currentIndex - 1] as any);
          }
        }} disabled={step === 'name'}>
            Back
          </Button>
          <div className="flex gap-3">
            <Button variant="secondary" onClick={onClose}>
              Cancel
            </Button>
            {step === 'batching' ? <Button variant="primary" onClick={handleCreate}>
                <CheckIcon className="w-4 h-4" />
                Create Pipeline
              </Button> : <Button variant="primary" onClick={() => {
            const currentIndex = activeSteps.indexOf(step);
            if (currentIndex < activeSteps.length - 1) {
              setStep(activeSteps[currentIndex + 1] as any);
            }
          }}>
                Continue
              </Button>}
          </div>
        </div>
      </div>
    </Modal>;
}