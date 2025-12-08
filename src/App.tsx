import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Sidebar } from './components/layout/Sidebar';
import { ToastProvider } from './components/ui/Toast';
import { Dashboard } from './pages/Dashboard';
import { DataSources } from './pages/DataSources';
import { Pipelines } from './pages/Pipelines';
import { Query } from './pages/Query';
import { Monitoring } from './pages/Monitoring';
import { Settings } from './pages/Settings';
export function App() {
  return <ToastProvider>
      <BrowserRouter>
        <div className="flex w-full min-h-screen bg-slate-950">
          <Sidebar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/sources" element={<DataSources />} />
              <Route path="/pipelines" element={<Pipelines />} />
              <Route path="/query" element={<Query />} />
              <Route path="/monitoring" element={<Monitoring />} />
              <Route path="/settings" element={<Settings />} />
            </Routes>
          </main>
        </div>
      </BrowserRouter>
    </ToastProvider>;
}