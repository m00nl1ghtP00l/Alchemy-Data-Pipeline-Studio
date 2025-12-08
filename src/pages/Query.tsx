import React, { useState } from 'react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { PlayIcon, SaveIcon, DownloadIcon, ChevronLeftIcon, ChevronRightIcon, DatabaseIcon, TableIcon, ClockIcon, AlertCircleIcon, KeyIcon } from 'lucide-react';
interface TableSchema {
  name: string;
  columns: {
    name: string;
    type: string;
    key?: string;
  }[];
  orderBy: string;
  partitionBy: string;
}
const tables: TableSchema[] = [{
  name: 'events_processed',
  orderBy: '(time, user)',
  partitionBy: 'toYYYYMM(time)',
  columns: [{
    name: 'user',
    type: 'String',
    key: 'ORDER BY'
  }, {
    name: 'event',
    type: 'String'
  }, {
    name: 'time',
    type: 'DateTime',
    key: 'ORDER BY'
  }, {
    name: 'page_url',
    type: 'String'
  }, {
    name: 'source',
    type: 'String'
  }, {
    name: 'session',
    type: 'String'
  }, {
    name: 'device_type',
    type: 'String'
  }, {
    name: 'ip_address',
    type: 'String'
  }]
}, {
  name: 'analytics_hourly',
  orderBy: '(timestamp, metric_name)',
  partitionBy: 'toYYYYMM(timestamp)',
  columns: [{
    name: 'timestamp',
    type: 'DateTime',
    key: 'ORDER BY'
  }, {
    name: 'metric_name',
    type: 'String',
    key: 'ORDER BY'
  }, {
    name: 'value',
    type: 'Float64'
  }, {
    name: 'dimensions',
    type: 'Map(String, String)'
  }]
}, {
  name: 'transactions',
  orderBy: '(timestamp, transaction_id)',
  partitionBy: 'toYYYYMM(timestamp)',
  columns: [{
    name: 'transaction_id',
    type: 'String',
    key: 'ORDER BY'
  }, {
    name: 'timestamp',
    type: 'DateTime',
    key: 'ORDER BY'
  }, {
    name: 'amount',
    type: 'Decimal(18,2)'
  }, {
    name: 'currency',
    type: 'String'
  }, {
    name: 'status',
    type: 'String'
  }]
}, {
  name: 'customers',
  orderBy: '(customer_id)',
  partitionBy: 'none',
  columns: [{
    name: 'customer_id',
    type: 'String',
    key: 'ORDER BY'
  }, {
    name: 'name',
    type: 'String'
  }, {
    name: 'email_hash',
    type: 'String'
  }, {
    name: 'created_at',
    type: 'DateTime'
  }, {
    name: 'segment',
    type: 'String'
  }]
}];
// Mock data generators
const generateEventsData = (count: number) => {
  const events = ['page_view', 'click', 'form_submit', 'download', 'signup'];
  const pages = ['/dashboard', '/pipelines', '/query', '/monitoring', '/sources', '/settings'];
  const devices = ['desktop', 'mobile', 'tablet'];
  const sources = ['https://google.com', 'https://twitter.com', 'direct', 'https://linkedin.com'];
  return Array.from({
    length: count
  }, (_, i) => {
    const now = new Date();
    const minutesAgo = Math.floor(Math.random() * 120);
    const time = new Date(now.getTime() - minutesAgo * 60000);
    return {
      user: `usr_${Math.random().toString(36).substr(2, 8)}`,
      event: events[Math.floor(Math.random() * events.length)],
      time: time.toISOString().replace('T', ' ').substr(0, 19),
      page_url: pages[Math.floor(Math.random() * pages.length)],
      source: sources[Math.floor(Math.random() * sources.length)],
      session: `sess_${Math.random().toString(36).substr(2, 6)}`,
      device_type: devices[Math.floor(Math.random() * devices.length)],
      ip_address: `192.168.${Math.floor(Math.random() * 255)}.***`
    };
  });
};
const generateAnalyticsData = (count: number) => {
  const metrics = ['page_views', 'unique_users', 'session_duration', 'bounce_rate', 'conversions'];
  return Array.from({
    length: count
  }, (_, i) => {
    const now = new Date();
    const hoursAgo = Math.floor(Math.random() * 24);
    const timestamp = new Date(now.getTime() - hoursAgo * 3600000);
    return {
      timestamp: timestamp.toISOString().replace('T', ' ').substr(0, 19),
      metric_name: metrics[Math.floor(Math.random() * metrics.length)],
      value: (Math.random() * 1000).toFixed(2),
      dimensions: '{"region":"us-east","env":"prod"}'
    };
  });
};
const generateTransactionsData = (count: number) => {
  const currencies = ['USD', 'EUR', 'GBP', 'JPY'];
  const statuses = ['completed', 'pending', 'failed', 'refunded'];
  return Array.from({
    length: count
  }, (_, i) => {
    const now = new Date();
    const minutesAgo = Math.floor(Math.random() * 180);
    const timestamp = new Date(now.getTime() - minutesAgo * 60000);
    return {
      transaction_id: `txn_${Math.random().toString(36).substr(2, 12)}`,
      timestamp: timestamp.toISOString().replace('T', ' ').substr(0, 19),
      amount: (Math.random() * 500 + 10).toFixed(2),
      currency: currencies[Math.floor(Math.random() * currencies.length)],
      status: statuses[Math.floor(Math.random() * statuses.length)]
    };
  });
};
const generateCustomersData = (count: number) => {
  const names = ['Alice Johnson', 'Bob Smith', 'Carol Davis', 'David Wilson', 'Eve Martinez'];
  const segments = ['enterprise', 'pro', 'starter', 'free'];
  return Array.from({
    length: count
  }, (_, i) => {
    const daysAgo = Math.floor(Math.random() * 365);
    const created = new Date(Date.now() - daysAgo * 86400000);
    return {
      customer_id: `cust_${Math.random().toString(36).substr(2, 10)}`,
      name: names[Math.floor(Math.random() * names.length)],
      email_hash: Math.random().toString(36).substr(2, 16),
      created_at: created.toISOString().replace('T', ' ').substr(0, 19),
      segment: segments[Math.floor(Math.random() * segments.length)]
    };
  });
};
const parseQuery = (query: string) => {
  const lowerQuery = query.toLowerCase();
  // Extract table name
  const fromMatch = query.match(/from\s+(\w+)/i);
  const tableName = fromMatch ? fromMatch[1] : null;
  // Extract LIMIT
  const limitMatch = query.match(/limit\s+(\d+)/i);
  const limit = limitMatch ? parseInt(limitMatch[1]) : 100;
  // Extract columns (simplified - just check if SELECT *)
  const selectAll = lowerQuery.includes('select *');
  return {
    tableName,
    limit,
    selectAll
  };
};
const executeQuery = (query: string) => {
  const {
    tableName,
    limit
  } = parseQuery(query);
  if (!tableName) {
    return {
      results: [],
      error: 'Could not parse table name from query'
    };
  }
  const table = tables.find(t => t.name === tableName);
  if (!table) {
    return {
      results: [],
      error: `Table '${tableName}' not found`
    };
  }
  let results: any[] = [];
  switch (tableName) {
    case 'events_processed':
      results = generateEventsData(limit);
      break;
    case 'analytics_hourly':
      results = generateAnalyticsData(limit);
      break;
    case 'transactions':
      results = generateTransactionsData(limit);
      break;
    case 'customers':
      results = generateCustomersData(limit);
      break;
    default:
      return {
        results: [],
        error: `No data generator for table '${tableName}'`
      };
  }
  return {
    results,
    error: null
  };
};
export function Query() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [selectedTable, setSelectedTable] = useState<string | null>('events_processed');
  const [query, setQuery] = useState(`SELECT user, event, time, page_url, device_type
FROM events_processed
WHERE time >= now() - INTERVAL 1 HOUR
ORDER BY time DESC
LIMIT 100`);
  const [results, setResults] = useState<any[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [isRunning, setIsRunning] = useState(false);
  const [queryTime, setQueryTime] = useState<string | null>(null);
  const [rowCount, setRowCount] = useState<number | null>(null);
  const [hasRun, setHasRun] = useState(false);
  const handleRunQuery = () => {
    setIsRunning(true);
    setError(null);
    const startTime = performance.now();
    setTimeout(() => {
      const {
        results: queryResults,
        error: queryError
      } = executeQuery(query);
      const endTime = performance.now();
      const executionTime = ((endTime - startTime) / 1000).toFixed(3);
      setIsRunning(false);
      setHasRun(true);
      if (queryError) {
        setError(queryError);
        setResults([]);
        setQueryTime(null);
        setRowCount(null);
      } else {
        setResults(queryResults);
        setQueryTime(executionTime);
        setRowCount(queryResults.length);
        setError(null);
      }
    }, 300 + Math.random() * 500); // Simulate network delay
  };
  return <div className="flex h-screen overflow-hidden bg-slate-950">
      {/* Sidebar */}
      <div className={`${sidebarOpen ? 'w-64' : 'w-0'} transition-all duration-300 border-r border-slate-800 bg-slate-900 overflow-hidden flex flex-col`}>
        <div className="p-4 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <DatabaseIcon className="w-5 h-5 text-emerald-400" />
            <h2 className="font-semibold text-slate-200">Tables</h2>
          </div>
          <button onClick={() => setSidebarOpen(false)} className="p-1 hover:bg-slate-800 rounded transition-colors">
            <ChevronLeftIcon className="w-4 h-4 text-slate-400" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-3 space-y-2">
          {tables.map(table => <div key={table.name}>
              <button onClick={() => setSelectedTable(selectedTable === table.name ? null : table.name)} className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-left transition-all ${selectedTable === table.name ? 'bg-emerald-500/10 text-emerald-400' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'}`}>
                <TableIcon className="w-4 h-4 flex-shrink-0" />
                <span className="font-mono text-sm truncate">{table.name}</span>
              </button>

              {selectedTable === table.name && <div className="mt-2 ml-6 space-y-1">
                  {table.columns.map(col => <div key={col.name} className="flex flex-col gap-1 px-2 py-1.5 text-xs group">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-slate-400 group-hover:text-slate-300 truncate">
                          {col.name}
                        </span>
                        {col.key && <div className="flex-shrink-0 text-amber-400" title={`Used in ${col.key}`}>
                            <KeyIcon className="w-3 h-3" />
                          </div>}
                      </div>
                      <span className="text-slate-500 font-mono text-xs">
                        {col.type}
                      </span>
                    </div>)}

                  <div className="mt-3 pt-2 border-t border-slate-800 space-y-1 text-xs">
                    <div className="px-2 py-1">
                      <span className="text-slate-500">ORDER BY:</span>
                      <span className="text-cyan-400 font-mono ml-2">
                        {table.orderBy}
                      </span>
                    </div>
                    <div className="px-2 py-1">
                      <span className="text-slate-500">PARTITION BY:</span>
                      <span className="text-cyan-400 font-mono ml-2">
                        {table.partitionBy}
                      </span>
                    </div>
                  </div>
                </div>}
            </div>)}
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <div className="p-6 border-b border-slate-800 flex items-center justify-between bg-slate-900">
          <div className="flex items-center gap-3">
            {!sidebarOpen && <button onClick={() => setSidebarOpen(true)} className="p-2 hover:bg-slate-800 rounded-lg transition-colors">
                <ChevronRightIcon className="w-5 h-5 text-slate-400" />
              </button>}
            <div>
              <h1 className="text-2xl font-bold text-slate-50">Query Editor</h1>
              <p className="text-slate-400 text-sm mt-1">
                Run SQL queries against your ClickHouse tables
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Button variant="primary" size="md" onClick={handleRunQuery} disabled={isRunning}>
              <PlayIcon className="w-4 h-4" />
              {isRunning ? 'Running...' : 'Run Query'}
            </Button>
            <Button variant="secondary" size="md">
              <SaveIcon className="w-4 h-4" />
              Save
            </Button>
            <Button variant="ghost" size="md">
              <DownloadIcon className="w-4 h-4" />
              Export
            </Button>
          </div>
        </div>

        {/* Query Editor */}
        <div className="flex-1 flex flex-col overflow-hidden min-h-0">
          <div className="p-6 pb-3">
            <Card className="flex flex-col h-80">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-semibold text-slate-300">
                  SQL Query
                </h3>
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <kbd className="px-2 py-1 bg-slate-800 rounded border border-slate-700 font-mono">
                    Cmd+Enter
                  </kbd>
                  <span>to run</span>
                </div>
              </div>
              <textarea value={query} onChange={e => setQuery(e.target.value)} onKeyDown={e => {
              if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
                handleRunQuery();
              }
            }} className="flex-1 w-full bg-slate-950 border border-slate-700 rounded-lg text-slate-100 font-mono text-sm p-4 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent resize-none leading-relaxed" spellCheck={false} placeholder="Enter your SQL query..." />
            </Card>
          </div>

          {/* Results */}
          <div className="flex-1 p-6 pt-3 overflow-hidden min-h-0">
            <Card className="h-full flex flex-col min-h-0">
              <div className="flex items-center justify-between mb-3 flex-shrink-0">
                <div className="flex items-center gap-3">
                  <h3 className="text-sm font-semibold text-slate-300">
                    Results
                  </h3>
                  {rowCount !== null && <>
                      <Badge variant="success">
                        {rowCount.toLocaleString()} rows
                      </Badge>
                      <div className="flex items-center gap-1.5 text-xs text-slate-500">
                        <ClockIcon className="w-3 h-3" />
                        <span>{queryTime}s</span>
                      </div>
                    </>}
                </div>
              </div>

              {error ? <div className="flex-1 flex items-center justify-center bg-slate-950 rounded-lg border border-red-500/20 min-h-0">
                  <div className="text-center p-8">
                    <AlertCircleIcon className="w-12 h-12 text-red-400 mx-auto mb-3" />
                    <p className="text-red-400 font-medium mb-1">Query Error</p>
                    <p className="text-slate-400 text-sm">{error}</p>
                  </div>
                </div> : !hasRun ? <div className="flex-1 flex items-center justify-center bg-slate-950 rounded-lg border border-slate-700 min-h-0">
                  <div className="text-center p-8">
                    <PlayIcon className="w-12 h-12 text-slate-600 mx-auto mb-3" />
                    <p className="text-slate-400 font-medium mb-1">
                      Ready to run
                    </p>
                    <p className="text-slate-500 text-sm">
                      Click "Run Query" or press Cmd+Enter
                    </p>
                  </div>
                </div> : results.length === 0 ? <div className="flex-1 flex items-center justify-center bg-slate-950 rounded-lg border border-slate-700 min-h-0">
                  <div className="text-center p-8">
                    <DatabaseIcon className="w-12 h-12 text-slate-600 mx-auto mb-3" />
                    <p className="text-slate-400 font-medium mb-1">
                      No results
                    </p>
                    <p className="text-slate-500 text-sm">
                      Query returned 0 rows
                    </p>
                  </div>
                </div> : <div className="flex-1 overflow-auto bg-slate-950 rounded-lg border border-slate-700 min-h-0">
                  <table className="w-full text-sm">
                    <thead className="bg-slate-900 sticky top-0">
                      <tr>
                        {results.length > 0 && Object.keys(results[0]).map(key => <th key={key} className="px-4 py-3 text-left font-semibold text-slate-300 border-b border-slate-700">
                              {key}
                            </th>)}
                      </tr>
                    </thead>
                    <tbody>
                      {results.map((row, i) => <tr key={i} className="border-b border-slate-800 hover:bg-slate-900/50 transition-colors">
                          {Object.values(row).map((value: any, j) => <td key={j} className="px-4 py-3 text-slate-300 font-mono text-xs">
                              {value}
                            </td>)}
                        </tr>)}
                    </tbody>
                  </table>
                </div>}
            </Card>
          </div>
        </div>
      </div>
    </div>;
}